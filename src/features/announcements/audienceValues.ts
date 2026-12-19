import { PROVINCE_LABELS, SPECIALTY_LABELS } from '@/contract';
import type { AnnouncementAudience } from '@/contract';

import { announcementsCopy } from './copy';

const copy = announcementsCopy.audienceSummary;

/** An audience in words: "Doctors · Cardiology · Punjab", or everyone. */
export function describeAudience(audience: AnnouncementAudience): string {
  const parts = [
    audience.roles.map((role) => announcementsCopy.roles[role]).join(', '),
    audience.specialties.map((key) => SPECIALTY_LABELS[key]).join(', '),
    audience.provinces.map((key) => PROVINCE_LABELS[key]).join(', '),
    audience.cities.join(', '),
    audience.organisationIds.length > 0
      ? copy.chosenClinics(audience.organisationIds.length)
      : '',
    audience.userIds.length > 0
      ? copy.chosenPeople(audience.userIds.length)
      : '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(copy.separator) : copy.everyone;
}

/** The first names an audience reaches, and how many more: "A, B and 2 more". */
export function namesLine(names: readonly string[], total: number): string {
  const more = total - names.length;
  if (more > 0) return copy.namesAndMore(names.join(', '), more);
  if (names.length === 2) return copy.twoNames(names[0], names[1]);
  return names.join(', ');
}
