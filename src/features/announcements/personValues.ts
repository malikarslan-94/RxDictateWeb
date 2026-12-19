import type {
  AnnouncementForPersonView,
  AnnouncementPersonView,
  AnnouncementReachRow,
} from '@/contract';
import { formatPrintDate } from '@/utils/date';
import { formatE164 } from '@/utils/phone';

import { announcementsCopy } from './copy';
import type { AudienceLine, PersonMark, PersonRow, ReachLine } from './types';

const copy = announcementsCopy.person;

/** Their clinics and cities, "Shifa Clinic · Lahore". */
const whereOf = (person: AnnouncementPersonView): string | null =>
  [
    person.clinics.map((clinic) => clinic.name).join(', '),
    person.cities.join(', '),
  ]
    .filter(Boolean)
    .join(' · ') || null;

/** A clinic member, named with where they work and their phone. */
export function toPersonRow(person: AnnouncementPersonView): PersonRow {
  return {
    id: person.id,
    name: person.name,
    detail:
      [whereOf(person), formatE164(person.phone)].filter(Boolean).join(' · ') ||
      null,
  };
}

/** One person an audience reaches now: who they are, where, and in what role. */
export function toAudienceLine(person: AnnouncementPersonView): AudienceLine {
  return {
    id: person.id,
    name: person.name,
    detail: whereOf(person),
    roles: person.roles
      .map((role) => announcementsCopy.audiencePeople.roles[role])
      .join(', '),
    phone: formatE164(person.phone),
  };
}

/** One person who was shown a sender's announcements, or one. */
export function toReachLine(row: AnnouncementReachRow): ReachLine {
  return {
    id: row.person.id,
    name: row.person.name,
    detail: whereOf(row.person),
    phone: formatE164(row.person.phone),
    announcements: row.announcements,
    shows: row.shows,
    clicks: row.clicks,
    dismissed: row.dismissed,
    lastShown: row.lastShownAt ? formatPrintDate(row.lastShownAt) : '',
  };
}

/** One person's record of one announcement: when they saw it, and what they did. */
export function personMarkOf(record: AnnouncementForPersonView): PersonMark {
  const seen =
    record.shows > 0 && record.lastShownAt
      ? copy.seen(record.shows, formatPrintDate(record.lastShownAt))
      : record.inAudience
        ? copy.notYet
        : copy.notNow;
  return {
    seen,
    clicks: record.clicks,
    actions: [
      record.dismissed ? copy.dismissed : null,
      record.reminded ? copy.reminded : null,
      record.registered ? copy.registered : null,
    ]
      .filter(Boolean)
      .join(', '),
  };
}
