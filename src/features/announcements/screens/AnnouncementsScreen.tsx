import { PageHeader, Pager, StateMessage } from '@/components';
import {
  Button,
  Icon,
  Segmented,
  Select,
  StatusChip,
  Table,
  TableHead,
  Td,
  Th,
  Tr,
} from '@/ui';

import { announcementsCopy } from '../copy';
import { useAnnouncements } from '../hooks/useAnnouncements';

const copy = announcementsCopy.list;

/** The console's announcements, newest first. */
export function AnnouncementsScreen() {
  const page = useAnnouncements();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="bell"
        title={copy.title}
        meta={copy.meta}
        actions={
          page.canCreate ? (
            <Button
              label={copy.add}
              icon={<Icon name="plus" className="size-4" />}
              onClick={page.create}
            />
          ) : null
        }
      />
      <div className="flex flex-wrap items-center gap-4">
        <Segmented
          label={copy.status}
          options={page.statusOptions}
          value={page.status}
          onChange={page.setStatus}
        />
        <div className="w-56">
          <Select
            label={copy.kind}
            options={page.kindOptions}
            value={page.kind}
            onChange={page.setKind}
          />
        </div>
      </div>
      {page.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.columns.title}</Th>
            <Th>{copy.columns.kind}</Th>
            <Th>{copy.columns.from}</Th>
            <Th>{copy.columns.window}</Th>
            <Th>{copy.columns.status}</Th>
          </TableHead>
          <tbody>
            {page.rows.map((row) => (
              <Tr key={row.id} onClick={() => page.open(row.id)}>
                <Td className="font-bold">{row.title}</Td>
                <Td>{row.kind}</Td>
                <Td>{row.from}</Td>
                <Td>{row.window}</Td>
                <Td>
                  <StatusChip label={row.status.label} tone={row.status.tone} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
          empty={copy.empty}
        />
      )}
      <Pager
        showing={page.showing}
        canGoBack={page.canGoBack}
        canGoOn={page.canGoOn}
        onPrevious={page.previous}
        onNext={page.next}
      />
    </div>
  );
}
