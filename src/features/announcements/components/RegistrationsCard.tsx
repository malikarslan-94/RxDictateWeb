import { Pager } from '@/components';
import { Button, Card, Icon, Table, TableHead, Td, Th, Tr } from '@/ui';

import { announcementsCopy } from '../copy';
import { useRegistrations } from '../hooks/useRegistrations';

const copy = announcementsCopy.registrations;

export type RegistrationsCardProps = { announcementId: string; title: string };

/** Who registered, with their consent, for the organiser. */
export function RegistrationsCard({
  announcementId,
  title,
}: RegistrationsCardProps) {
  const list = useRegistrations(announcementId, title);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-section">{copy.title}</h2>
        {list.canDownload ? (
          <Button
            label={copy.download}
            variant="secondary"
            size="small"
            icon={<Icon name="download" className="size-4" />}
            loading={list.isDownloading}
            onClick={() => void list.download()}
          />
        ) : null}
      </div>
      {list.isEmpty ? (
        <p className="text-meta text-ink-secondary">{copy.empty}</p>
      ) : (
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
      )}
    </Card>
  );
}
