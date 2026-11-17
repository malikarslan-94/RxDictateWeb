import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Action } from '@/constants/roles';
import { Routes, reviewPath } from '@/constants/routes';
import { DATED_KINDS } from '@/contract';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';
import { formatPrintDate } from '@/utils/date';

import {
  useGetAnnouncementQuery,
  usePublishAnnouncementMutation,
  useWithdrawAnnouncementMutation,
} from '../api';
import { AnnouncementStatus } from '../constants';
import { announcementsCopy } from '../copy';
import { statusMark } from '../utils';

const copy = announcementsCopy;

/**
 * One announcement in the console, or a new one: what it is, and publishing
 * or taking it down. The form itself is useAnnouncementForm's.
 */
export function useAnnouncementPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;
  const query = useGetAnnouncementQuery(id ?? '', { skip: isNew });
  const view = query.data ?? null;
  const canEdit = useCan(Action['announcement.create']);
  const canPublish = useCan(Action['announcement.publish']);
  const canSeeRegistrations = useCan(Action['announcement.registrations.read']);
  const canSeePeople = useCan(Action['announcement.people.read']);
  const canReview = useCan(Action['submission.review']);
  const [publish, publishing] = usePublishAnnouncementMutation();
  const [withdraw, withdrawing] = useWithdrawAnnouncementMutation();
  const [isAskingWithdraw, setIsAskingWithdraw] = useState(false);
  const status = view?.status;
  const mark = view ? statusMark(view) : null;
  const submissionId = view?.submissionId ?? null;

  return {
    isNew,
    view,
    isLoading: query.isLoading,
    error: query.error ? messageFor(toApiError(query.error)) : undefined,
    retry: query.refetch,
    title: view?.title ?? copy.editor.newTitle,
    meta: mark && view ? mark.label : copy.editor.newTitle,
    back: () => navigate(Routes.platformAnnouncements),
    isReadOnly: !canEdit || status === AnnouncementStatus.withdrawn,
    withdrawnNote: view?.withdrawnAt
      ? copy.editor.withdrawnNote(formatPrintDate(view.withdrawnAt))
      : null,
    canPublish: canPublish && status === AnnouncementStatus.draft,
    isPublishing: publishing.isLoading,
    publish: () => (view ? publish(view.id) : undefined),
    canWithdraw: canPublish && status === AnnouncementStatus.published,
    isAskingWithdraw,
    askWithdraw: () => setIsAskingWithdraw(true),
    closeWithdraw: () => setIsAskingWithdraw(false),
    isWithdrawing: withdrawing.isLoading,
    withdraw: async () => {
      if (!view) return;
      const result = await withdraw(view.id);
      if (!('error' in result)) setIsAskingWithdraw(false);
    },
    /** A company's own, sent for review: say so, and link back to the review. */
    sentByNote:
      submissionId && view?.sponsor
        ? copy.editor.sentBy(view.sponsor.name)
        : null,
    openReview:
      submissionId && canReview
        ? () => navigate(reviewPath(submissionId))
        : null,
    /** Totals, once it has been out. */
    showsStats: !!view && status !== AnnouncementStatus.draft,
    /** Who it reached, person by person, once it has been out. */
    showsReach: !!view && canSeePeople && status !== AnnouncementStatus.draft,
    showsRegistrations:
      !!view &&
      canSeeRegistrations &&
      status !== AnnouncementStatus.draft &&
      DATED_KINDS.includes(view.kind),
  };
}

export type AnnouncementPage = ReturnType<typeof useAnnouncementPage>;
