import type { ReactNode } from 'react';

import { Banner, Card, StatusChip } from '@/ui';
import { cx } from '@/utils/classes';

import { submissionsCopy } from '../copy';
import type { SubmissionState } from '../hooks/useSubmission';
import { SubmissionHistory } from './SubmissionHistory';

const copy = submissionsCopy.detail;

export type SubmissionDetailProps = {
  submission: SubmissionState;
  /** Under "what it asks for": a reviewer's possible duplicates. */
  extra?: ReactNode;
};

/** One submission: what it asks for beside what's live, and its history. */
export function SubmissionDetail({ submission, extra }: SubmissionDetailProps) {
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
      <Card className="flex flex-col gap-3">
        <h2 className="text-section">{copy.compare}</h2>
        {submission.isDiscontinue ? (
          <p className="text-body">{copy.discontinue}</p>
        ) : null}
        <table className="w-full text-left text-body">
          <thead className="text-meta text-ink-secondary">
            <tr>
              <th className="py-2 font-medium">{copy.field}</th>
              {submission.hasCurrent ? (
                <th className="py-2 font-medium">{copy.now}</th>
              ) : null}
              <th className="py-2 font-medium">{copy.asked}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {submission.compare.map((row) => (
              <tr key={row.key}>
                <td className="py-2 text-ink-secondary">{row.label}</td>
                {submission.hasCurrent ? (
                  <td className="py-2">{row.now}</td>
                ) : null}
                <td
                  className={cx(
                    'py-2',
                    row.isChanged && 'font-bold text-primary-strong',
                  )}
                >
                  {row.asked ?? copy.unchanged}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {extra}
      <SubmissionHistory rows={submission.history} />
    </div>
  );
}
