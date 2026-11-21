import { useNavigate, useParams } from 'react-router';

import { Routes, companySubmissionPath } from '@/constants/routes';
import type { CreateCompanyAnnouncementBody } from '@/contract';
import { readCompanyPayload } from '@/features/announcements';
import { useSubmission } from '@/features/submissions';
import { selectActiveMembership } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

import { useGetOwnCompanyQuery, useSendAnnouncementMutation } from '../api';
import { companyCopy } from '../copy';
import { allowanceText } from '../utils';

const copy = companyCopy.send;

/**
 * Writing an announcement to send for review: a new one, or one RxDictate
 * sent back (`:id` is its submission), corrected and sent again. Either way
 * it then opens the submission, to follow where it stands.
 */
export function useSendAnnouncement() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const membership = useAppSelector(selectActiveMembership);
  const submission = useSubmission(id);
  const company = useGetOwnCompanyQuery();
  const [send] = useSendAnnouncementMutation();
  const isCorrecting = id !== undefined;
  const view = submission.view;
  const initial = view ? readCompanyPayload(view.payload) : null;

  return {
    title: isCorrecting ? copy.correctTitle : copy.newTitle,
    meta: isCorrecting && view ? submission.title : copy.meta,
    /** A correction waits for what was sent; a new one starts at once. */
    isReady: !isCorrecting || initial !== null,
    isLoading: submission.isLoading,
    error: submission.error,
    retry: submission.retry,
    editorKey: view?.id ?? Routes.companyAnnouncementNew,
    companyId: membership?.practiceId ?? '',
    companyName: membership?.practiceName ?? '',
    initial,
    announcement: submission.announcement,
    note: company.data
      ? allowanceText(company.data.announcementAllowance)
      : null,
    onSend: async (payload: CreateCompanyAnnouncementBody) => {
      if (id) {
        await submission.resubmit(payload);
        navigate(companySubmissionPath(id));
        return;
      }
      const sent = await send(payload).unwrap();
      navigate(companySubmissionPath(sent.id));
    },
    back: () =>
      navigate(id ? companySubmissionPath(id) : Routes.companyAnnouncements),
  };
}
