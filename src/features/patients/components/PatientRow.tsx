import { Avatar, StatusChip, Td, Tr } from '@/ui';
import { cx } from '@/utils/classes';

import { usePatientRowSummary } from '../hooks/usePatientRowSummary';
import type { PatientRowItem } from '../types';

export type PatientRowProps = {
  row: PatientRowItem;
  selected: boolean;
  /** A card is open beside the table: the tag column shows only on a wide window. */
  compact: boolean;
  onSelect: () => void;
};

/** One patient in the table: who, when last seen, last diagnosis, visits, new or regular. */
export function PatientRow({
  row,
  selected,
  compact,
  onSelect,
}: PatientRowProps) {
  const summary = usePatientRowSummary(row.patient);
  return (
    <Tr
      selected={selected}
      onClick={onSelect}
      className={cx(selected && 'row-selected-bar')}
    >
      <Td>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Avatar name={row.name} />
          </span>
          <div className="sm:whitespace-nowrap">
            <p className="font-bold">{row.name}</p>
            <p className="text-meta text-ink-secondary">{row.details}</p>
          </div>
        </div>
      </Td>
      <Td className="whitespace-nowrap">{row.lastVisit}</Td>
      <Td className="hidden max-w-64 sm:table-cell">
        {summary.isLoading ? null : (
          <p
            className={cx(
              'line-clamp-2',
              !summary.hasDiagnosis && 'text-meta text-ink-secondary',
            )}
          >
            {summary.diagnosis}
          </p>
        )}
      </Td>
      <Td className="hidden font-bold sm:table-cell">{summary.visits}</Td>
      <Td className={cx('text-right', compact && 'xl:hidden wide:table-cell')}>
        {summary.visitor ? (
          <StatusChip
            label={summary.visitor.label}
            tone={summary.visitor.tone}
          />
        ) : null}
      </Td>
    </Tr>
  );
}
