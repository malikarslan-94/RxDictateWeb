import { RegistrationsTable } from '@/features/announcements';
import { Button, Dialog, Icon } from '@/ui';

import { companyCopy } from '../copy';
import { useOwnRegistrations } from '../hooks/useOwnRegistrations';

const copy = companyCopy.announcements;

export type OwnRegistrationsDialogProps = {
  announcementId: string;
  title: string;
  onClose: () => void;
};

/** Who registered for one of the company's seminars or events, with their consent. */
export function OwnRegistrationsDialog({
  announcementId,
  title,
  onClose,
}: OwnRegistrationsDialogProps) {
  const list = useOwnRegistrations(announcementId, title);

  return (
    <Dialog
      title={copy.registrationsTitle(title)}
      width="wide"
      onClose={onClose}
      actions={
        <>
          <Button label={copy.close} variant="secondary" onClick={onClose} />
          {list.canDownload ? (
            <Button
              label={copy.download}
              icon={<Icon name="download" className="size-4" />}
              loading={list.isDownloading}
              onClick={() => void list.download()}
            />
          ) : null}
        </>
      }
    >
      <RegistrationsTable list={list} />
    </Dialog>
  );
}
