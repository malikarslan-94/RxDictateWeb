import { z } from 'zod';

import {
  DATED_KINDS,
  announcementCtaSchema,
  announcementKindSchema,
  announcementPlacementSchema,
  audienceRoleSchema,
  provinceSchema,
  specialtySchema,
} from '@/contract';

import { AnnouncementCta, AnnouncementKind } from './constants';
import { announcementsCopy } from './copy';

const copy = announcementsCopy.editor;

const isHttps = (value: string) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

/** '' for none, or a whole number between `min` and `max`. */
const wholeNumber = (min: number, max: number) =>
  z.string().refine((value) => {
    if (value.trim() === '') return true;
    const number = Number(value);
    return Number.isInteger(number) && number >= min && number <= max;
  }, copy.numberInvalid);

/**
 * The editor, as typed: dates are `YYYY-MM-DD`, times `HH:mm`, cities one
 * line. An event happens on one day. A product is one of its sponsor's own
 * medicines. A company's form is the same, with itself as the sponsor.
 */
export const announcementFormSchema = z
  .object({
    kind: announcementKindSchema,
    title: z.string().trim().min(1, copy.titleRequired).max(120),
    body: z.string().trim().min(1, copy.bodyRequired).max(1000),
    link: z.string().trim().max(500),
    cta: announcementCtaSchema,
    imageKey: z.string().nullable(),
    /** '' for RxDictate's own. */
    sponsorId: z.string(),
    /** A product's medicine; '' until one is chosen. */
    drugId: z.string(),
    eventDate: z.string(),
    startsTime: z.string(),
    endsTime: z.string(),
    place: z.string().trim().max(300),
    onlineUrl: z.string().trim().max(500),
    showFrom: z.string().min(1, copy.dateRequired),
    showUntil: z.string().min(1, copy.dateRequired),
    placements: z
      .array(announcementPlacementSchema)
      .min(1, copy.placementsRequired),
    priority: wholeNumber(-1000, 1000),
    maxShows: wholeNumber(1, 1000),
    roles: z.array(audienceRoleSchema),
    specialties: z.array(specialtySchema),
    provinces: z.array(provinceSchema),
    cities: z.string().max(2000),
    /** Doctors chosen by name. A company's form never has any. */
    userIds: z.array(z.string()),
  })
  .superRefine((form, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });
    if (form.link && !isHttps(form.link)) issue('link', copy.linkInvalid);
    if (form.showUntil && form.showUntil < form.showFrom) {
      issue('showUntil', copy.untilAfter);
    }
    if (form.kind === AnnouncementKind.product) {
      if (!form.sponsorId) issue('sponsorId', copy.sponsorRequired);
      if (!form.drugId) issue('drugId', copy.productRequired);
    }
    if (!DATED_KINDS.includes(form.kind)) {
      if (
        form.cta === AnnouncementCta.register ||
        form.cta === AnnouncementCta.addToCalendar
      ) {
        issue('cta', copy.ctaNotForKind);
      }
      return;
    }
    if (!form.eventDate) issue('eventDate', copy.dateRequired);
    if (!form.startsTime) issue('startsTime', copy.timeRequired);
    if (form.endsTime && form.endsTime <= form.startsTime) {
      issue('endsTime', copy.endsAfter);
    }
    if (!form.place && !form.onlineUrl) issue('place', copy.placeOrOnline);
    if (form.onlineUrl && !isHttps(form.onlineUrl)) {
      issue('onlineUrl', copy.linkInvalid);
    }
  });

export type AnnouncementForm = z.input<typeof announcementFormSchema>;
