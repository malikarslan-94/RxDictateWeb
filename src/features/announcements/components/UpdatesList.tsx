import { IconButton } from '@/ui';

import { announcementsCopy } from '../copy';
import type { AnnouncementSlot } from '../hooks/useAnnouncementSlot';
import { AnnouncementActions } from './AnnouncementActions';
import { AnnouncementMeta } from './AnnouncementMeta';

const copy = announcementsCopy;

export type UpdatesListProps = { slot: AnnouncementSlot };

/**
 * The bell's Updates: every announcement meant for this person's inbox. The
 * slot is held by the bell's owner, so the register dialog it opens outlives
 * the bell's pop-up.
 */
export function UpdatesList({ slot }: UpdatesListProps) {
  if (slot.entries.length === 0) {
    return <p className="text-meta text-ink-secondary">{copy.updates.empty}</p>;
  }

  return (
    <ul className="relative flex max-h-96 flex-col gap-4 overflow-y-auto">
      {slot.entries.map((entry) => (
        <li
          key={entry.id}
          className="flex flex-col gap-2 border-b border-border pb-4 last:border-b-0"
        >
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <AnnouncementMeta item={entry} />
            </div>
            <IconButton
              icon="close"
              size="small"
              tone="plain"
              label={copy.slot.dismiss}
              onClick={entry.dismiss}
            />
          </div>
          <p className="text-body font-bold">{entry.title}</p>
          <p className="line-clamp-3 text-meta text-ink-secondary">
            {entry.body}
          </p>
          <AnnouncementActions entry={entry} busy={slot.isBusy} compact />
        </li>
      ))}
    </ul>
  );
}
