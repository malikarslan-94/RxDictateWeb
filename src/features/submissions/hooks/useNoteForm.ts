import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { messageFor, toApiError } from '@/lib/api';

import { useRejectSubmissionMutation, useRequestChangesMutation } from '../api';
import { NoteMode } from '../constants';
import { submissionsCopy } from '../copy';
import type { NoteRequest } from './useSubmission';

const copy = submissionsCopy.noteDialog;

const noteSchema = z.object({
  note: z.string().trim().min(1, copy.noteRequired).max(1000),
});

/** Rejecting, or asking for changes: either way the sender reads why. */
export function useNoteForm({
  submissionId,
  request,
  onDone,
}: {
  submissionId: string;
  request: NoteRequest;
  onDone: () => void;
}) {
  const [reject, rejecting] = useRejectSubmissionMutation();
  const [requestChanges, requesting] = useRequestChangesMutation();
  const isReject = request.mode === NoteMode.reject;
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: { note: '' },
  });

  return {
    title: isReject ? copy.rejectTitle : copy.changesTitle,
    placeholder: isReject ? copy.rejectPlaceholder : copy.changesPlaceholder,
    submitLabel: isReject ? copy.reject : copy.send,
    isDestructive: isReject,
    control,
    submit: handleSubmit(async ({ note }) => {
      try {
        if (isReject) {
          await reject({
            id: submissionId,
            body: { note, duplicateOfId: request.duplicateOfId },
          }).unwrap();
        } else {
          await requestChanges({ id: submissionId, note }).unwrap();
        }
        onDone();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving: rejecting.isLoading || requesting.isLoading,
    formError: formState.errors.root?.message,
  };
}
