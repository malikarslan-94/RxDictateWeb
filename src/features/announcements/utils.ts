import { APP_NAME } from '@/constants/app';
import { commonCopy } from '@/constants/copy';
import { DATED_KINDS } from '@/contract';
import type {
  AnnouncementProductView,
  AnnouncementRegistrationView,
  AnnouncementSlotView,
  AnnouncementView,
  CompanyProductView,
} from '@/contract';
import {
  formatClockTime,
  formatDayAndDate,
  formatPrintDate,
  formatShortDate,
} from '@/utils/date';
import { formatE164 } from '@/utils/phone';

import {
  AnnouncementStatus,
  DEFAULT_EVENT_HOURS,
  STATUS_TONE,
} from './constants';
import { announcementsCopy as copy } from './copy';
import { personMarkOf } from './personValues';
import type {
  AnnouncementRow,
  ProductRow,
  RegistrationLine,
  SlotItem,
  StatusMark,
} from './types';

const MS_PER_HOUR = 60 * 60 * 1000;

const sponsorLineOf = (view: {
  isSponsored: boolean;
  sponsor: { name: string } | null;
}): string | null => {
  if (view.sponsor) return copy.slot.sponsoredBy(view.sponsor.name);
  return view.isSponsored ? copy.slot.sponsored : null;
};

/** A product as doctors see it named: brand and strength. */
export const productNameOf = (
  product: { brand: string; strength: string } | null,
): string | null =>
  product ? [product.brand, product.strength].filter(Boolean).join(' ') : null;

/** A search result in the editor's medicine field. */
export function toProductRow(view: AnnouncementProductView): ProductRow {
  return {
    id: view.id,
    name: productNameOf(view) ?? view.brand,
    detail:
      [commonCopy.medicineForms[view.form], view.composition]
        .filter(Boolean)
        .join(' · ') || null,
  };
}

/** An announcement as a slot draws it. */
export function toSlotItem(
  view: AnnouncementSlotView,
  now: Date = new Date(),
): SlotItem {
  const event = view.event;
  const where = event
    ? [event.place, event.onlineUrl ? copy.slot.online : null]
        .filter(Boolean)
        .join(' · ')
    : null;
  return {
    id: view.id,
    kind: view.kind,
    kindLabel: copy.kinds[view.kind],
    title: view.title,
    body: view.body,
    imageUrl: view.image?.url ?? null,
    sponsorLine: sponsorLineOf(view),
    productName: productNameOf(view.product),
    when: event
      ? copy.slot.when(
          formatDayAndDate(event.startsAt),
          formatClockTime(event.startsAt),
        )
      : null,
    where: where || null,
    link: view.link ?? event?.onlineUrl ?? null,
    cta: view.cta,
    isUpcoming:
      DATED_KINDS.includes(view.kind) && event !== null && event.startsAt > now,
    isReminded: view.reminded,
    isRegistered: view.registered,
    view,
  };
}

/** Where one stands: draft, live, ended or taken down. A company's view has the same two fields. */
export function statusMark(
  view: Pick<AnnouncementView, 'status' | 'ended'>,
): StatusMark {
  const state =
    view.status === AnnouncementStatus.published && view.ended
      ? 'ended'
      : view.status;
  return { label: copy.statuses[state], tone: STATUS_TONE[state] };
}

/** "26 Sep – 10 Oct". */
export function windowOf(
  view: Pick<AnnouncementView, 'showFrom' | 'showUntil'>,
) {
  return copy.list.window(
    formatShortDate(view.showFrom),
    formatShortDate(view.showUntil),
  );
}

export function toAnnouncementRow(view: AnnouncementView): AnnouncementRow {
  return {
    id: view.id,
    title: view.title,
    kind: copy.kinds[view.kind],
    from: view.sponsor?.name ?? copy.slot.fromRxDictate,
    window: windowOf(view),
    status: statusMark(view),
    person: view.forPerson ? personMarkOf(view.forPerson) : null,
  };
}

/** Options for a choice, each labelled from copy. */
export const optionsOf = <V extends string>(
  values: readonly V[],
  labels: Record<V, string>,
) => values.map((value) => ({ value, label: labels[value] }));

/** One of a company's own products, in its announcement's medicine field. */
export function toOwnProductRow(view: CompanyProductView): ProductRow {
  return {
    id: view.id,
    name: productNameOf(view) ?? view.brand,
    detail:
      [commonCopy.medicineForms[view.form], view.composition]
        .filter(Boolean)
        .join(' · ') || null,
  };
}

/** One registration, as a table shows it. */
export function toRegistrationLine(
  view: AnnouncementRegistrationView,
): RegistrationLine {
  return {
    id: view.id,
    name: view.name,
    phone: formatE164(view.phone),
    clinic: view.clinic.name,
    at: formatPrintDate(view.registeredAt),
  };
}

/* ------------------------------------------------------------------ *
 * Add to calendar: an .ics file any calendar app opens.
 * ------------------------------------------------------------------ */

const icsText = (text: string) =>
  text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');

const icsTime = (date: Date) =>
  date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

/** The event as a one-event calendar file, or null when it has no date. */
export function toIcs(item: SlotItem, now: Date = new Date()): string | null {
  const event = item.view.event;
  if (!event) return null;
  const ends =
    event.endsAt ??
    new Date(event.startsAt.getTime() + DEFAULT_EVENT_HOURS * MS_PER_HOUR);
  const description = [item.body, item.link].filter(Boolean).join('\n\n');
  const location = [event.place, event.onlineUrl].filter(Boolean).join(' · ');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${APP_NAME}//Announcements//EN`,
    'BEGIN:VEVENT',
    `UID:${item.id}@${APP_NAME.toLowerCase()}`,
    `DTSTAMP:${icsTime(now)}`,
    `DTSTART:${icsTime(event.startsAt)}`,
    `DTEND:${icsTime(ends)}`,
    `SUMMARY:${icsText(item.title)}`,
    `DESCRIPTION:${icsText(description)}`,
    ...(location ? [`LOCATION:${icsText(location)}`] : []),
    ...(event.onlineUrl ? [`URL:${event.onlineUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
