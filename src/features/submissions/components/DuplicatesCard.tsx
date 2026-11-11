import type { DrugView } from '@/contract';
import { Card, TextLink } from '@/ui';

import { NoteMode } from '../constants';
import { submissionsCopy } from '../copy';
import type { SubmissionState } from '../hooks/useSubmission';

const copy = submissionsCopy;

export type DuplicatesCardProps = {
  submission: SubmissionState;
};

/**
 * What in the catalog may be the same product. A proposal can merge into one;
 * a new product can be turned down as a duplicate of one.
 */
export function DuplicatesCard({ submission }: DuplicatesCardProps) {
  const describe = (drug: DrugView) =>
    [drug.brand, drug.strength, drug.company, drug.drapRegNo]
      .filter(Boolean)
      .join(' · ');

  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-section">{copy.detail.duplicates}</h2>
      {submission.duplicates.length === 0 ? (
        <p className="text-body text-ink-secondary">
          {copy.detail.noDuplicates}
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {submission.duplicates.map((drug) => (
            <li
              key={drug.id}
              className="flex items-center justify-between gap-4 py-2"
            >
              <span className="min-w-0 text-body">{describe(drug)}</span>
              {submission.mayDecide && submission.isProposal ? (
                <TextLink
                  label={copy.actions.merge}
                  disabled={submission.isApproving}
                  onClick={() => submission.mergeInto(drug.id)}
                />
              ) : null}
              {submission.canRejectAsDuplicate ? (
                <TextLink
                  label={copy.actions.rejectAsDuplicate}
                  tone="danger"
                  onClick={() =>
                    submission.askNote({
                      mode: NoteMode.reject,
                      duplicateOfId: drug.id,
                    })
                  }
                />
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
