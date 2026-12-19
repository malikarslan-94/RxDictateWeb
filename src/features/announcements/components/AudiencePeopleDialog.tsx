import { Pager, StateMessage } from '@/components';
import type { AnnouncementAudience } from '@/contract';
import { Button, Dialog, Table, TableHead, Td, Th, Tr } from '@/ui';

import { announcementsCopy } from '../copy';
import { useAudiencePeople } from '../hooks/useAudiencePeople';

const copy = announcementsCopy.audiencePeople;

export type AudiencePeopleDialogProps = {
  audience: AnnouncementAudience;
  onClose: () => void;
};

/** Everyone an audience reaches now, by name. RxDictate's console only. */
export function AudiencePeopleDialog({
  audience,
  onClose,
}: AudiencePeopleDialogProps) {
  const people = useAudiencePeople(audience);

  return (
    <Dialog
      title={copy.title}
      description={copy.note}
      onClose={onClose}
      width="wide"
      actions={
        <Button label={copy.close} variant="secondary" onClick={onClose} />
      }
    >
      {people.rows.length > 0 ? (
        <div className="flex flex-col gap-4">
          <Table>
            <TableHead>
              <Th>{copy.columns.person}</Th>
              <Th>{copy.columns.role}</Th>
              <Th>{copy.columns.phone}</Th>
            </TableHead>
            <tbody>
              {people.rows.map((row) => (
                <Tr key={row.id}>
                  <Td>
                    <p className="font-bold">{row.name}</p>
                    {row.detail ? (
                      <p className="text-meta text-ink-secondary">
                        {row.detail}
                      </p>
                    ) : null}
                  </Td>
                  <Td>{row.roles}</Td>
                  <Td>{row.phone}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
          <Pager
            showing={people.showing}
            canGoBack={people.canGoBack}
            canGoOn={people.canGoOn}
            onPrevious={people.previous}
            onNext={people.next}
          />
        </div>
      ) : (
        <StateMessage
          isLoading={people.isLoading}
          error={people.error}
          onRetry={people.retry}
          empty={copy.empty}
        />
      )}
    </Dialog>
  );
}
