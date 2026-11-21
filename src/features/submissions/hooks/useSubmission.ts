import { useState } from 'react';
import { useNavigate } from 'react-router';
import { skipToken } from '@reduxjs/toolkit/query';

import { Action, OrganisationStatus } from '@/constants/roles';
import { announcementPath } from '@/constants/routes';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';
import { formatPrintDate } from '@/utils/date';

import {
  useApproveSubmissionMutation,
  useGetSubmissionQuery,
  useResubmitSubmissionMutation,
  useWithdrawSubmissionMutation,
} from '../api';
import { NoteMode, SubmissionStatus, SubmissionType } from '../constants';
import { submissionsCopy as copy } from '../copy';
import {
  compareRows,
  historyRows,
  statusMark,
  submissionTitle,
} from '../utils';

/** The note dialog over a submission: what for, and the duplicate it names. */
export type NoteRequest = { mode: NoteMode; duplicateOfId?: string };

/**
 * One submission: what it asks for beside what's live, its history, and what
 * this person may do about it. A reviewer decides; the sender withdraws or
 * sends it again. The server refuses anything out of turn.
 */
export function useSubmission(id: string | undefined) {
  const navigate = useNavigate();
  const detail = useGetSubmissionQuery(id ?? skipToken);
  const canReview = useCan(Action['submission.review']);
  const [approve, approving] = useApproveSubmissionMutation();
  const [resubmit, resubmitting] = useResubmitSubmissionMutation();
  const [withdraw, withdrawing] = useWithdrawSubmissionMutation();
  const [note, setNote] = useState<NoteRequest | null>(null);

  const data = detail.data ?? null;
  const view = data?.submission ?? null;
  const current = data?.current ?? null;
  const status = view?.status;
  const isOpen =
    status === SubmissionStatus.pending ||
    status === SubmissionStatus.changesRequested;
  const isSenderSuspended =
    view?.organisation.status === OrganisationStatus.suspended;
  const isProposal = view?.type === SubmissionType['drug.propose'];
  const isAnnouncement = view?.type === SubmissionType['announcement.create'];
  const mayDecide =
    canReview && status === SubmissionStatus.pending && !isSenderSuspended;
  const draftId = canReview ? (view?.resultAnnouncementId ?? null) : null;

  return {
    view,
    isLoading: detail.isLoading,
    error: detail.error ? messageFor(toApiError(detail.error)) : undefined,
    retry: detail.refetch,
    title: view ? submissionTitle(view, current) : '',
    type: view ? copy.types[view.type] : '',
    status: view ? statusMark(view.status) : null,
    meta: view
      ? [
          copy.detail.from(view.organisation.name),
          copy.detail.sent(formatPrintDate(view.submittedAt)),
        ].join(' · ')
      : '',
    reviewerNote: view?.note ?? null,
    isDiscontinue: view?.type === SubmissionType['drug.discontinue'],
    /** A company's announcement: shown as it would look, not field by field. */
    isAnnouncement,
    /** The sending company's announcement allowance, for an announcement. */
    allowance: data?.allowance ?? null,
    /** An announcement's medicine and image, as the server names them. */
    announcement: data?.announcement ?? null,
    compare: view && !isAnnouncement ? compareRows(view, current) : [],
    /** The live row it's about, for a sender correcting a change. */
    current,
    hasCurrent: current !== null,
    duplicates: data?.duplicates ?? [],
    history: view ? historyRows(view) : [],
    suspendedNote:
      canReview && isSenderSuspended && status === SubmissionStatus.pending
        ? copy.detail.suspended
        : null,

    // A reviewer
    mayDecide,
    isProposal,
    approveLabel: isProposal
      ? copy.actions.publish
      : isAnnouncement
        ? copy.actions.approveDraft
        : copy.actions.approve,
    /**
     * A proposal publishes or merges; anything else just approves. An
     * announcement becomes a draft, which opens to be checked and published.
     */
    approve: async () => {
      if (!view) return;
      const result = await approve({
        id: view.id,
        body: isProposal ? { decision: 'publish' } : {},
      });
      const draft = result.data?.resultAnnouncementId;
      if (isAnnouncement && draft) navigate(announcementPath(draft));
    },
    /** The draft an approved announcement became, for a reviewer. */
    openDraft: draftId ? () => navigate(announcementPath(draftId)) : null,
    mergeInto: (drugId: string) =>
      view &&
      approve({ id: view.id, body: { decision: 'merge', intoDrugId: drugId } }),
    isApproving: approving.isLoading,
    canRejectAsDuplicate:
      mayDecide && view?.type === SubmissionType['drug.create'],
    note,
    askNote: (request: NoteRequest) => setNote(request),
    closeNote: () => setNote(null),

    // The sender
    canWithdraw: !canReview && isOpen,
    withdraw: () => view && withdraw(view.id),
    isWithdrawing: withdrawing.isLoading,
    canResubmit: !canReview && status === SubmissionStatus.changesRequested,
    /** Again, with a corrected payload. Throws what the server said, for a form to show. */
    resubmit: (payload: Record<string, unknown>) =>
      view
        ? resubmit({ id: view.id, body: { payload } }).unwrap()
        : Promise.resolve(),
    /** Again, as it stands: a proposal, a claim or a discontinuation. */
    sendAgain: () => view && resubmit({ id: view.id, body: {} }),
    isResubmitting: resubmitting.isLoading,
  };
}

export type SubmissionState = ReturnType<typeof useSubmission>;
