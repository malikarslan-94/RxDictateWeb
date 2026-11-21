import type { ReactNode } from 'react';

import { AnnouncementRequestCard } from '@/features/announcements';
import { Banner, StatusChip } from '@/ui';

import { submissionsCopy } from '../copy';
import type { SubmissionState } from '../hooks/useSubmission';
import { CompareCard } from './CompareCard';
import { SubmissionHistory } from './SubmissionHistory';

const copy = submissionsCopy.detail;

export type SubmissionDetailProps = {
  submission: SubmissionState;
  /** Under "what it asks for": a reviewer's possible duplicates. */
  extra?: ReactNode;
};

/**
 * One submission: what it asks for beside what's live (a company's
 * announcement as it would look), and its history.
 */
export function SubmissionDetail({ submission, extra }: SubmissionDetailProps) {
  const view = submission.view;

  return (
    <div className="flex flex-col gap-5">
      {submission.status ? (
        <div className="flex items-center gap-3">
          <StatusChip
            label={submission.status.label}
            tone={submission.status.tone}
          />
          <p className="text-meta text-ink-secondary">{submission.type}</p>
        </div>
      ) : null}
      {submission.reviewerNote ? (
        <Banner tone="warning">
          <p className="font-bold">{copy.note}</p>
          <p>{submission.reviewerNote}</p>
        </Banner>
      ) : null}
      {submission.suspendedNote ? (
        <Banner tone="danger">{submission.suspendedNote}</Banner>
      ) : null}
      {submission.isAnnouncement && view ? (
        <AnnouncementRequestCard
          payload={view.payload}
          sponsorName={view.organisation.name}
          allowance={submission.allowance}
          announcement={submission.announcement}
        />
      ) : (
        <CompareCard submission={submission} />
      )}
      {extra}
      <SubmissionHistory rows={submission.history} />
    </div>
  );
}
