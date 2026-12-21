import { SubmissionStatusChip } from '@/features/submissions';
import { IconButton, StatusChip, Td, TextLink, Tr } from '@/ui';

import { medicinesCopy } from '../copy';
import type { DrugListRow } from '../types';

const copy = medicinesCopy.lists;

export type DrugListRowViewProps = {
  row: DrugListRow;
  /** Whoever may offer the clinic's own items to the national catalog. */
  canPropose: boolean;
  onEdit: () => void;
  onPropose: () => void;
  onSendAgain: () => void;
  onRemove: () => void;
};

/** One medicine on a list, with its marks and what can be done to it. */
export function DrugListRowView({
  row,
  canPropose,
  onEdit,
  onPropose,
  onSendAgain,
  onRemove,
}: DrugListRowViewProps) {
  return (
    <Tr>
      <Td>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold">{row.title}</p>
          {row.marks.map((mark) => (
            <StatusChip key={mark.label} label={mark.label} tone={mark.tone} />
          ))}
          {row.proposal ? (
            <SubmissionStatusChip status={row.proposal.status} />
          ) : null}
        </div>
        <p className="text-meta text-ink-secondary">{row.generic}</p>
        {/* A phone has no company column. */}
        <p className="text-meta text-ink-secondary sm:hidden">{row.company}</p>
        {row.proposal?.note ? (
          <p className="text-meta text-ink-secondary">{row.proposal.note}</p>
        ) : null}
      </Td>
      <Td className="hidden sm:table-cell">{row.company}</Td>
      <Td className="text-right">
        <div className="flex items-center justify-end gap-4">
          {canPropose && row.isProposable ? (
            <TextLink label={copy.propose} tone="muted" onClick={onPropose} />
          ) : null}
          {canPropose && row.canSendAgain ? (
            <TextLink
              label={copy.proposeAgain}
              tone="muted"
              onClick={onSendAgain}
            />
          ) : null}
          {row.canEdit ? (
            <TextLink label={copy.edit} tone="muted" onClick={onEdit} />
          ) : null}
          <IconButton
            icon="trash"
            label={copy.remove(row.title)}
            tone="danger"
            onClick={onRemove}
          />
        </div>
      </Td>
    </Tr>
  );
}
