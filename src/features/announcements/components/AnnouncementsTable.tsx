import { StatusChip, Table, TableHead, Td, Th, Tr } from '@/ui';

import { announcementsCopy } from '../copy';
import type { AnnouncementRow } from '../types';

const copy = announcementsCopy;

export type AnnouncementsTableProps = {
  rows: AnnouncementRow[];
  onOpen: (id: string) => void;
};

/** The console's announcements, one per line, with one doctor's record when filtered by them. */
export function AnnouncementsTable({ rows, onOpen }: AnnouncementsTableProps) {
  const hasPerson = rows.some((row) => row.person !== null);

  return (
    <Table>
      <TableHead>
        <Th>{copy.list.columns.title}</Th>
        <Th>{copy.list.columns.kind}</Th>
        <Th>{copy.list.columns.from}</Th>
        <Th>{copy.list.columns.window}</Th>
        <Th>{copy.list.columns.status}</Th>
        {hasPerson ? (
          <>
            <Th>{copy.person.columns.seen}</Th>
            <Th>{copy.person.columns.clicks}</Th>
            <Th>{copy.person.columns.actions}</Th>
          </>
        ) : null}
      </TableHead>
      <tbody>
        {rows.map((row) => (
          <Tr key={row.id} onClick={() => onOpen(row.id)}>
            <Td className="font-bold">{row.title}</Td>
            <Td>{row.kind}</Td>
            <Td>{row.from}</Td>
            <Td>{row.window}</Td>
            <Td>
              <StatusChip label={row.status.label} tone={row.status.tone} />
            </Td>
            {hasPerson ? (
              <>
                <Td>{row.person?.seen}</Td>
                <Td>{row.person?.clicks}</Td>
                <Td className="text-ink-secondary">{row.person?.actions}</Td>
              </>
            ) : null}
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
