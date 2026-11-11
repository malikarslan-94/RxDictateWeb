import { StatusChip, Table, TableHead, Td, Th, Tr } from '@/ui';

import { submissionsCopy } from '../copy';
import type { SubmissionRow } from '../types';

const copy = submissionsCopy.queue.columns;

export type SubmissionsTableProps = {
  rows: SubmissionRow[];
  /** A sender's own list leaves out who sent it. */
  showSender?: boolean;
  onOpen: (row: SubmissionRow) => void;
};

/** Submissions, one per line; a line opens it. */
export function SubmissionsTable({
  rows,
  showSender = false,
  onOpen,
}: SubmissionsTableProps) {
  return (
    <Table>
      <TableHead>
        <Th>{copy.item}</Th>
        <Th>{copy.type}</Th>
        {showSender ? <Th>{copy.from}</Th> : null}
        <Th>{copy.status}</Th>
        <Th>{copy.sent}</Th>
      </TableHead>
      <tbody>
        {rows.map((row) => (
          <Tr key={row.id} onClick={() => onOpen(row)}>
            <Td className="font-bold">{row.title}</Td>
            <Td>{row.type}</Td>
            {showSender ? <Td>{row.from}</Td> : null}
            <Td>
              <StatusChip label={row.status.label} tone={row.status.tone} />
            </Td>
            <Td className="text-ink-secondary">{row.sent}</Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
