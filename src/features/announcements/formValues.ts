import { DATED_KINDS } from '@/contract';
import type {
  AnnouncementAudience,
  AnnouncementView,
  CreateAnnouncementBody,
} from '@/contract';
import {
  addDays,
  formatClockTime,
  formatDayAndDate,
  fromDateString,
  toDateString,
} from '@/utils/date';
import { splitList } from '@/utils/text';
import { timeOnDay, toTimeString } from '@/utils/time';

import { AnnouncementCta, AnnouncementKind, Placement } from './constants';
import { announcementsCopy as copy } from './copy';
import type { AnnouncementForm } from './schemas';
import type { PreviewItem } from './types';

/** How long a new announcement shows for, unless changed. */
const DEFAULT_WINDOW_DAYS = 14;

/** A new announcement: an update, shown in the bell for two weeks. */
export function emptyAnnouncementForm(
  today: Date = new Date(),
): AnnouncementForm {
  return {
    kind: AnnouncementKind.update,
    title: '',
    body: '',
    link: '',
    cta: AnnouncementCta.none,
    imageKey: null,
    sponsorId: '',
    drugId: '',
    eventDate: '',
    startsTime: '',
    endsTime: '',
    place: '',
    onlineUrl: '',
    showFrom: toDateString(today),
    showUntil: toDateString(addDays(today, DEFAULT_WINDOW_DAYS)),
    placements: [Placement['inbox.updates']],
    priority: '',
    maxShows: '',
    roles: [],
    specialties: [],
    provinces: [],
    cities: '',
    userIds: [],
  };
}

/** What it says, its dates and its audience's rules: a saved one's, or a company's payload. */
type Content = Pick<
  AnnouncementView,
  | 'kind'
  | 'title'
  | 'body'
  | 'link'
  | 'cta'
  | 'imageKey'
  | 'event'
  | 'drugId'
  | 'showFrom'
  | 'showUntil'
> & {
  audience: Pick<
    AnnouncementAudience,
    'roles' | 'specialties' | 'provinces' | 'cities'
  >;
};

/** The parts of the form a saved announcement and a company's payload share. */
export function contentToForm(
  content: Content,
): Omit<
  AnnouncementForm,
  'sponsorId' | 'placements' | 'priority' | 'maxShows' | 'userIds'
> {
  const event = content.event;
  return {
    kind: content.kind,
    title: content.title,
    body: content.body,
    link: content.link ?? '',
    cta: content.cta,
    imageKey: content.imageKey,
    drugId: content.drugId ?? '',
    eventDate: event ? toDateString(event.startsAt) : '',
    startsTime: event ? toTimeString(event.startsAt) : '',
    endsTime: event?.endsAt ? toTimeString(event.endsAt) : '',
    place: event?.place ?? '',
    onlineUrl: event?.onlineUrl ?? '',
    showFrom: toDateString(content.showFrom),
    // The last day it shows, as picked: the server keeps the end of that day.
    showUntil: toDateString(content.showUntil),
    roles: content.audience.roles,
    specialties: content.audience.specialties,
    provinces: content.audience.provinces,
    cities: content.audience.cities.join(', '),
  };
}

export function toAnnouncementForm(view: AnnouncementView): AnnouncementForm {
  return {
    ...contentToForm(view),
    sponsorId: view.sponsor?.id ?? '',
    placements: view.placements,
    priority: view.priority === 0 ? '' : String(view.priority),
    maxShows: view.maxShows === null ? '' : String(view.maxShows),
    userIds: view.audience.userIds,
  };
}

/**
 * The audience as the server takes it. The clinics an audience names one by
 * one aren't edited here, so they're kept as they were.
 */
export function toAudience(
  form: Pick<
    AnnouncementForm,
    'roles' | 'specialties' | 'provinces' | 'cities' | 'userIds'
  >,
  kept: AnnouncementView | null,
): AnnouncementAudience {
  return {
    roles: form.roles,
    specialties: form.specialties,
    provinces: form.provinces,
    cities: splitList(form.cities),
    organisationIds: kept?.audience.organisationIds ?? [],
    userIds: form.userIds,
  };
}

const endOfDay = (value: string) =>
  new Date(addDays(fromDateString(value), 1).getTime() - 1);

const numberOr = <T>(value: string, empty: T) =>
  value.trim() === '' ? empty : Number(value);

/** What the editor sends: a whole announcement, for a new one or an edit. */
export function toAnnouncementBody(
  form: AnnouncementForm,
  kept: AnnouncementView | null,
): CreateAnnouncementBody {
  const isDated = DATED_KINDS.includes(form.kind);
  const day = isDated ? fromDateString(form.eventDate) : null;
  return {
    kind: form.kind,
    title: form.title.trim(),
    body: form.body.trim(),
    imageKey: form.imageKey,
    link: form.link.trim() || null,
    cta: form.cta,
    event: day
      ? {
          startsAt: timeOnDay(form.startsTime, day),
          endsAt: form.endsTime ? timeOnDay(form.endsTime, day) : null,
          place: form.place.trim() || null,
          onlineUrl: form.onlineUrl.trim() || null,
        }
      : null,
    drugId: form.kind === AnnouncementKind.product ? form.drugId || null : null,
    sponsorId: form.sponsorId || null,
    showFrom: fromDateString(form.showFrom),
    showUntil: endOfDay(form.showUntil),
    audience: toAudience(form, kept),
    placements: form.placements,
    priority: numberOr(form.priority, 0),
    maxShows: numberOr(form.maxShows, null),
  };
}

/** The form as Today's banner would draw it, for the editor's preview. */
export function toPreview(
  form: AnnouncementForm,
  extra: {
    sponsorName: string | null;
    imageUrl: string | null;
    productName: string | null;
  },
): PreviewItem {
  const isDated = DATED_KINDS.includes(form.kind);
  const startsAt =
    isDated && form.eventDate && form.startsTime
      ? timeOnDay(form.startsTime, fromDateString(form.eventDate))
      : null;
  const where = [form.place.trim(), form.onlineUrl ? copy.slot.online : '']
    .filter(Boolean)
    .join(' · ');
  const isSponsored =
    extra.sponsorName !== null || form.kind === AnnouncementKind.product;
  return {
    kindLabel: copy.kinds[form.kind],
    sponsorLine: extra.sponsorName
      ? copy.slot.sponsoredBy(extra.sponsorName)
      : isSponsored
        ? copy.slot.sponsored
        : null,
    productName: extra.productName,
    when: startsAt
      ? copy.slot.when(formatDayAndDate(startsAt), formatClockTime(startsAt))
      : null,
    where: isDated && where ? where : null,
    title: form.title,
    body: form.body,
    imageUrl: extra.imageUrl,
    ctaLabel: form.cta === AnnouncementCta.none ? null : copy.ctas[form.cta],
  };
}
