import { FormTextarea } from '@/components';
import { Banner, Button, Dialog } from '@/ui';

import { NOTE_FORM_ID } from '../constants';
import { submissionsCopy } from '../copy';
import { useNoteForm } from '../hooks/useNoteForm';
import type { NoteRequest } from '../hooks/useSubmission';

const copy = submissionsCopy.noteDialog;

export type NoteDialogProps = {
  submissionId: string;
  request: NoteRequest;
  onClose: () => void;
};

/** Rejecting, or asking for changes, with the note the sender reads. */
export function NoteDialog({
  submissionId,
  request,
  onClose,
}: NoteDialogProps) {
  const form = useNoteForm({ submissionId, request, onDone: onClose });
  return (
    <Dialog
      title={form.title}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.cancel} variant="secondary" onClick={onClose} />
          <Button
            type="submit"
            form={NOTE_FORM_ID}
            label={form.submitLabel}
            variant={form.isDestructive ? 'destructive' : 'primary'}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={NOTE_FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormTextarea
          control={form.control}
          name="note"
          label={copy.label}
          placeholder={form.placeholder}
          autoFocus
        />
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
