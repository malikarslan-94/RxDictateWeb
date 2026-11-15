import { Button, TextLink } from '@/ui';

import { announcementsCopy } from '../copy';
import type { SlotEntry } from '../hooks/useAnnouncementSlot';

const copy = announcementsCopy.slot;

export type AnnouncementActionsProps = {
  entry: SlotEntry;
  busy: boolean;
  /** Smaller buttons, for the menu's card. */
  compact?: boolean;
};

/** Its own button, Remind me, and the registration it already has. */
export function AnnouncementActions({
  entry,
  busy,
  compact = false,
}: AnnouncementActionsProps) {
  const size = compact ? 'small' : 'medium';
  const hasAny =
    entry.primary || entry.canRemind || entry.isRegistered || entry.canOpen;
  if (!hasAny) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {entry.primary ? (
        <Button
          label={entry.primary.label}
          size={size}
          onClick={entry.primary.onClick}
        />
      ) : null}
      {entry.canRemind ? (
        <Button
          label={entry.remindLabel}
          variant={entry.isReminded ? 'tonal' : 'secondary'}
          size={size}
          disabled={busy}
          onClick={() => void entry.toggleRemind()}
        />
      ) : null}
      {entry.isRegistered ? (
        <span className="flex items-center gap-2 text-meta text-ink-secondary">
          {copy.registered}
          {entry.isUpcoming ? (
            <TextLink
              label={copy.cancelRegistration}
              onClick={() => void entry.cancelRegistration()}
            />
          ) : null}
        </span>
      ) : null}
      {entry.canOpen && !entry.primary ? (
        <TextLink
          label={announcementsCopy.ctas.learnMore}
          onClick={entry.open}
        />
      ) : null}
    </div>
  );
}
