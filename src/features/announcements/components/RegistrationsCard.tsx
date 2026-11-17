import { Button, Card, Icon } from '@/ui';

import { announcementsCopy } from '../copy';
import { useRegistrations } from '../hooks/useRegistrations';
import { RegistrationsTable } from './RegistrationsTable';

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
      <RegistrationsTable list={list} />
    </Card>
  );
}
