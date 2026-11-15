import { useEffect, useRef, useState } from 'react';

import type { AnnouncementPlacement } from '@/contract';
import { saveFile } from '@/lib/files';
import { fileSafeName } from '@/utils/text';

import {
  useClearReminderMutation,
  useGetSlotsQuery,
  useSendAnnouncementEventMutation,
  useSetReminderMutation,
  useUnregisterMutation,
} from '../api';
import {
  AnnouncementCta,
  AnnouncementEvent,
  ICS_CONTENT_TYPE,
} from '../constants';
import { announcementsCopy } from '../copy';
import type { SlotItem } from '../types';
import { toIcs, toSlotItem } from '../utils';

const copy = announcementsCopy;
const ICS_EXTENSION = '.ics';

/**
 * What one slot shows and what its buttons do. Each item drawn is reported
 * once as shown (the cap counts these); a dismissal hides it at once.
 * `isDrawn` is false while the slot is out of sight, like the bell's
 * Updates while the bell is shut: nothing counts as shown then.
 */
export function useAnnouncementSlot(
  placement: AnnouncementPlacement,
  isDrawn = true,
) {
  const slots = useGetSlotsQuery(placement);
  const [sendEvent] = useSendAnnouncementEventMutation();
  const [setReminder, reminding] = useSetReminderMutation();
  const [clearReminder, clearing] = useClearReminderMutation();
  const [unregister, unregistering] = useUnregisterMutation();
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [registering, setRegistering] = useState<SlotItem | null>(null);
  const reported = useRef(new Set<string>());

  const items = (slots.data ?? [])
    .map((view) => toSlotItem(view))
    .filter((item) => !hidden.includes(item.id));
  const drawnIds = items.map((item) => item.id).join();

  useEffect(() => {
    if (!isDrawn) return;
    drawnIds
      .split(',')
      .filter((id) => id && !reported.current.has(id))
      .forEach((id) => {
        reported.current.add(id);
        sendEvent({ id, type: AnnouncementEvent.shown }).catch(() => undefined);
      });
  }, [drawnIds, isDrawn, sendEvent]);

  const clicked = (item: SlotItem) =>
    sendEvent({ id: item.id, type: AnnouncementEvent.clicked }).catch(
      () => undefined,
    );

  const openLink = (item: SlotItem) => {
    if (!item.link) return;
    void clicked(item);
    window.open(item.link, '_blank', 'noopener,noreferrer');
  };

  const addToCalendar = (item: SlotItem) => {
    const ics = toIcs(item);
    if (!ics) return;
    void clicked(item);
    saveFile(
      new Blob([ics], { type: ICS_CONTENT_TYPE }),
      `${fileSafeName(item.title)}${ICS_EXTENSION}`,
    );
  };

  /** The announcement's own button, if it has one this person can use now. */
  const primaryOf = (item: SlotItem) => {
    switch (item.cta) {
      case AnnouncementCta.learnMore:
        return item.link
          ? { label: copy.ctas.learnMore, onClick: () => openLink(item) }
          : null;
      case AnnouncementCta.addToCalendar:
        return item.isUpcoming
          ? {
              label: copy.ctas.addToCalendar,
              onClick: () => addToCalendar(item),
            }
          : null;
      case AnnouncementCta.register:
        return item.isUpcoming && !item.isRegistered
          ? {
              label: copy.ctas.register,
              onClick: () => {
                void clicked(item);
                setRegistering(item);
              },
            }
          : null;
      default:
        return null;
    }
  };

  return {
    entries: items.map((item) => ({
      ...item,
      primary: primaryOf(item),
      canOpen: item.link !== null,
      open: () => openLink(item),
      canRemind: item.isUpcoming,
      remindLabel: item.isReminded ? copy.slot.reminded : copy.slot.remind,
      toggleRemind: () =>
        item.isReminded ? clearReminder(item.id) : setReminder(item.id),
      cancelRegistration: () => unregister(item.id),
      dismiss: () => {
        setHidden((ids) => [...ids, item.id]);
        sendEvent({ id: item.id, type: AnnouncementEvent.dismissed }).catch(
          () => undefined,
        );
      },
    })),
    isBusy:
      reminding.isLoading || clearing.isLoading || unregistering.isLoading,
    registering,
    closeRegister: () => setRegistering(null),
  };
}

export type AnnouncementSlot = ReturnType<typeof useAnnouncementSlot>;
export type SlotEntry = AnnouncementSlot['entries'][number];
