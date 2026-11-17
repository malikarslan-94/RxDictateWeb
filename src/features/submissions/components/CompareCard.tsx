import { Card } from '@/ui';
import { cx } from '@/utils/classes';

import { submissionsCopy } from '../copy';
import type { SubmissionState } from '../hooks/useSubmission';

const copy = submissionsCopy.detail;

export type CompareCardProps = { submission: SubmissionState };

/** A product submission: what it asks for, field by field, beside what's live. */
export function CompareCard({ submission }: CompareCardProps) {
  return (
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
  );
}
