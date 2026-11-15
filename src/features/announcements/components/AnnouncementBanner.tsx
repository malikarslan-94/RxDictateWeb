import { Card, IconButton } from '@/ui';

import { Placement } from '../constants';
import { announcementsCopy } from '../copy';
import { useAnnouncementSlot } from '../hooks/useAnnouncementSlot';
import { AnnouncementActions } from './AnnouncementActions';
import { AnnouncementMeta } from './AnnouncementMeta';
import { RegisterDialog } from './RegisterDialog';

/** Today's banner: the one announcement the server picks for it, if any. */
export function AnnouncementBanner() {
  const slot = useAnnouncementSlot(Placement['today.banner']);
  const entry = slot.entries[0];
  if (!entry) return null;

  return (
    <Card className="flex items-start gap-5">
      {entry.imageUrl ? (
        <img
          src={entry.imageUrl}
          alt=""
          className="h-28 w-48 shrink-0 rounded-control object-cover"
        />
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <AnnouncementMeta item={entry} />
        <div className="flex flex-col gap-1">
          <h2 className="text-section">{entry.title}</h2>
          <p className="line-clamp-2 text-body text-ink-secondary">
            {entry.body}
          </p>
        </div>
        <AnnouncementActions entry={entry} busy={slot.isBusy} />
      </div>
      <IconButton
        icon="close"
        label={announcementsCopy.slot.dismiss}
        onClick={entry.dismiss}
      />
      {slot.registering ? (
        <RegisterDialog item={slot.registering} onClose={slot.closeRegister} />
      ) : null}
    </Card>
  );
}
