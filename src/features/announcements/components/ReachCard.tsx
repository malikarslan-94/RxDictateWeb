import { Pager, StateMessage } from '@/components';
import { Card, Table, TableHead, Td, Th, Tr } from '@/ui';

import { announcementsCopy } from '../copy';
import { useReach } from '../hooks/useReach';

const copy = announcementsCopy.reach;

export type ReachCardProps = {
  /** A company, or OWN_SENDER: everyone its announcements reached. */
  sponsorId?: string;
  /** One announcement: everyone it reached. */
  announcementId?: string;
};

/** Who was shown it, person by person. RxDictate's console only. */
export function ReachCard({ sponsorId, announcementId }: ReachCardProps) {
  const reach = useReach({ sponsorId, announcementId });

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-section">{copy.title}</h2>
        <p className="text-meta text-ink-secondary">{copy.note}</p>
      </div>
      {reach.rows.length > 0 ? (
        <>
          <Table>
            <TableHead>
              <Th>{copy.columns.person}</Th>
              <Th>{copy.columns.phone}</Th>
              {reach.isSender ? <Th>{copy.columns.announcements}</Th> : null}
              <Th>{copy.columns.shows}</Th>
              <Th>{copy.columns.clicks}</Th>
              <Th>{copy.columns.dismissed}</Th>
              <Th>{copy.columns.lastShown}</Th>
            </TableHead>
            <tbody>
              {reach.rows.map((row) => (
                <Tr key={row.id}>
                  <Td>
                    <p className="font-bold">{row.name}</p>
                    {row.detail ? (
                      <p className="text-meta text-ink-secondary">
                        {row.detail}
                      </p>
                    ) : null}
                  </Td>
                  <Td>{row.phone}</Td>
                  {reach.isSender ? <Td>{row.announcements}</Td> : null}
                  <Td>{row.shows}</Td>
                  <Td>{row.clicks}</Td>
                  <Td>{row.dismissed}</Td>
                  <Td className="text-ink-secondary">{row.lastShown}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
          <Pager
            showing={reach.showing}
            canGoBack={reach.canGoBack}
            canGoOn={reach.canGoOn}
            onPrevious={reach.previous}
            onNext={reach.next}
          />
        </>
      ) : (
        <StateMessage
          isLoading={reach.isLoading}
          error={reach.error}
          onRetry={reach.retry}
          empty={copy.empty}
        />
      )}
    </Card>
  );
}
