import { Card } from '@/ui';

import { submissionsCopy } from '../copy';
import type { HistoryRow } from '../types';

export type SubmissionHistoryProps = {
  rows: HistoryRow[];
};

/** Every step a submission went through, oldest first, with its notes. */
export function SubmissionHistory({ rows }: SubmissionHistoryProps) {
  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-section">{submissionsCopy.detail.history}</h2>
      <ol className="flex flex-col gap-3">
        {rows.map((row) => (
          <li key={row.key} className="flex flex-col">
            <p className="text-body">
              <span className="font-bold">{row.step}</span>{' '}
              <span className="text-ink-secondary">{row.at}</span>
            </p>
            {row.note ? (
              <p className="text-meta text-ink-secondary">{row.note}</p>
            ) : null}
          </li>
        ))}
      </ol>
    </Card>
  );
}
