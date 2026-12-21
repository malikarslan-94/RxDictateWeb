import {
  Avatar,
  Button,
  Icon,
  StatusChip,
  Table,
  TableHead,
  Td,
  Th,
  Tr,
} from '@/ui';
import { cx } from '@/utils/classes';

import { todayCopy } from '../copy';
import type { TodayRow } from '../types';

const copy = todayCopy.list;

/**
 * Today's list: token, patient, why they came, when, where they stand, and the
 * next step. Under the wide breakpoint the arrival time and the reason go
 * under the patient's name, so the next step still fits at 1280. On a phone
 * where they stand goes there too.
 */
export function TodayTable({ rows }: { rows: TodayRow[] }) {
  return (
    <Table>
      <TableHead>
        <Th className="w-16">{copy.columns.token}</Th>
        <Th>{copy.columns.patient}</Th>
        <Th className="hidden wide:table-cell">{copy.columns.reason}</Th>
        <Th className="hidden wide:table-cell">{copy.columns.added}</Th>
        <Th className="hidden sm:table-cell">{copy.columns.status}</Th>
        <Th />
      </TableHead>
      <tbody>
        {rows.map((row) => (
          <Tr key={row.id} selected={row.isCurrent}>
            <Td>
              <span
                className={cx(
                  'flex size-10 items-center justify-center rounded-sm text-body font-bold',
                  row.isCurrent
                    ? 'bg-primary text-ink-on-primary'
                    : 'bg-primary-tint text-primary-strong',
                )}
              >
                {row.token}
              </span>
            </Td>
            <Td>
              <div className="flex items-center gap-3">
                <span className="hidden sm:block">
                  <Avatar name={row.name} />
                </span>
                <div className="sm:whitespace-nowrap">
                  <p className="font-bold">{row.name}</p>
                  <p className="text-meta text-ink-secondary">{row.details}</p>
                  <p className="max-w-40 truncate text-meta text-ink-secondary wide:hidden">
                    {row.visitLine}
                  </p>
                  <div className="mt-1.5 sm:hidden">
                    <StatusChip
                      label={row.status.label}
                      tone={row.status.tone}
                      icon={row.status.icon}
                    />
                  </div>
                </div>
              </div>
            </Td>
            <Td className="hidden text-ink-secondary wide:table-cell">
              {row.reason}
            </Td>
            <Td className="hidden whitespace-nowrap text-ink-secondary wide:table-cell">
              {row.added}
            </Td>
            <Td className="hidden sm:table-cell">
              <StatusChip
                label={row.status.label}
                tone={row.status.tone}
                icon={row.status.icon}
              />
            </Td>
            <Td className="text-right">
              {row.action.kind === 'view' ? (
                <Button
                  label={row.action.label}
                  variant="text"
                  size="small"
                  onClick={row.action.open}
                />
              ) : row.action.kind === 'continue' ? (
                <Button
                  label={row.action.label}
                  size="small"
                  onClick={row.action.open}
                />
              ) : (
                <Button
                  label={row.action.label}
                  variant="tonal"
                  size="small"
                  icon={<Icon name="mic" className="size-4" />}
                  onClick={row.action.open}
                />
              )}
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
