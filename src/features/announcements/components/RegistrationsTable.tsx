import { Pager } from '@/components';
import { Table, TableHead, Td, Th, Tr } from '@/ui';

import { announcementsCopy } from '../copy';
import type { RegistrationList } from '../types';

const copy = announcementsCopy.registrations;

export type RegistrationsTableProps = { list: RegistrationList };

/** Who registered, a page at a time, or a line saying nobody has yet. */
export function RegistrationsTable({ list }: RegistrationsTableProps) {
  if (list.isEmpty) {
    return <p className="text-meta text-ink-secondary">{copy.empty}</p>;
  }
  return (
    <>
      <Table>
        <TableHead>
          <Th>{copy.columns.name}</Th>
          <Th>{copy.columns.phone}</Th>
          <Th>{copy.columns.clinic}</Th>
          <Th>{copy.columns.at}</Th>
        </TableHead>
        <tbody>
          {list.rows.map((row) => (
            <Tr key={row.id}>
              <Td className="font-bold">{row.name}</Td>
              <Td>{row.phone}</Td>
              <Td>{row.clinic}</Td>
              <Td>{row.at}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
      <Pager
        showing={list.showing}
        canGoBack={list.canGoBack}
        canGoOn={list.canGoOn}
        onPrevious={list.previous}
        onNext={list.next}
      />
    </>
  );
}
