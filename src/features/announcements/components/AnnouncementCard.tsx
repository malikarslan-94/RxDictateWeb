import { IconButton } from '@/ui';

import { Placement } from '../constants';
import { announcementsCopy } from '../copy';
import { useAnnouncementSlot } from '../hooks/useAnnouncementSlot';
import { AnnouncementActions } from './AnnouncementActions';
import { AnnouncementMeta } from './AnnouncementMeta';
import { RegisterDialog } from './RegisterDialog';

/** The menu's card: the one announcement the server picks for it, if any. */
export function AnnouncementCard() {
  const slot = useAnnouncementSlot(Placement['sidebar.card']);
  const entry = slot.entries[0];
  if (!entry) return null;

  return (
    <div className="relative flex flex-col gap-2 rounded-card border border-border bg-bg p-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <AnnouncementMeta item={entry} />
        </div>
        <IconButton
          icon="close"
          size="small"
          label={announcementsCopy.slot.dismiss}
          onClick={entry.dismiss}
        />
      </div>
      <p className="text-body font-bold">{entry.title}</p>
      <AnnouncementActions entry={entry} busy={slot.isBusy} compact />
      {slot.registering ? (
        <RegisterDialog item={slot.registering} onClose={slot.closeRegister} />
      ) : null}
    </div>
  );
}
