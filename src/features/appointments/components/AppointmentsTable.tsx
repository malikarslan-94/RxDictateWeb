import {
  Avatar,
  StatusChip,
  Table,
  TableHead,
  Td,
  TextLink,
  Th,
  Tr,
} from '@/ui';

import { appointmentsCopy } from '../copy';
import type { useSchedule } from '../hooks/useSchedule';

const copy = appointmentsCopy.schedule;

type Row = ReturnType<typeof useSchedule>['appointments'][number];

/** The chosen day's appointments, earliest first. */
export function AppointmentsTable({ rows }: { rows: Row[] }) {
  return (
    <Table>
      <TableHead>
        <Th className="w-20 sm:w-28">{copy.columns.time}</Th>
        <Th>{copy.columns.patient}</Th>
        {/* Narrower windows show these under the patient instead. */}
        <Th className="hidden sm:table-cell">{copy.columns.kind}</Th>
        <Th className="hidden md:table-cell">{copy.columns.note}</Th>
        <Th />
      </TableHead>
      <tbody>
        {rows.map((row) => (
          <Tr key={row.id}>
            <Td className="font-bold">{row.time}</Td>
            <Td>
              <div className="flex items-center gap-3">
                <span className="hidden sm:block">
                  <Avatar name={row.name} />
                </span>
                <div>
                  <p className="font-bold">{row.name}</p>
                  <p className="text-meta text-ink-secondary">{row.details}</p>
                  <p className="text-meta sm:hidden">{row.kind}</p>
                  {row.note ? (
                    <p className="text-meta text-ink-secondary md:hidden">
                      {row.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </Td>
            <Td className="hidden sm:table-cell">{row.kind}</Td>
            <Td className="hidden text-ink-secondary md:table-cell">
              {row.note}
            </Td>
            <Td className="text-right">
              {row.hasArrived ? (
                <StatusChip label={copy.arrived} tone="ready" icon="check" />
              ) : (
                <TextLink
                  label={copy.cancel}
                  tone="danger"
                  aria-label={row.cancelLabel}
                  onClick={row.askCancel}
                />
              )}
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
