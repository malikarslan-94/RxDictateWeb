import {
  announcementCtaSchema,
  announcementEventTypeSchema,
  announcementKindSchema,
  announcementPlacementSchema,
  announcementStatusSchema,
  audienceRoleSchema,
} from '@/contract';
import type { ListAnnouncementsQuery } from '@/contract';
import type { ChipTone } from '@/ui';

export const AnnouncementKind = announcementKindSchema.enum;
export const AnnouncementCta = announcementCtaSchema.enum;
export const AnnouncementStatus = announcementStatusSchema.enum;
export const Placement = announcementPlacementSchema.enum;
export const AnnouncementEvent = announcementEventTypeSchema.enum;
export const AudienceRole = audienceRoleSchema.enum;

/** A product's medicine: the sponsor's own, found as it's typed. */
export const PRODUCT_SEARCH_LIMIT = 20;
export const PRODUCT_SEARCH_DEBOUNCE_MS = 250;

/** The buttons an announcement without a date may have. */
export const UNDATED_CTAS = [AnnouncementCta.learnMore, AnnouncementCta.none];

/** Clinic members found by name or phone: from two letters, as the contract asks. */
export const PEOPLE_SEARCH_MIN = 2;
export const PEOPLE_SEARCH_LIMIT = 20;
export const PEOPLE_SEARCH_DEBOUNCE_MS = 250;
/** How many people one audience may name, as the contract allows. */
export const MAX_CHOSEN_PEOPLE = 500;

/** "Who it reached", a page at a time. */
export const REACH_PAGE_SIZE = 20;
/** "Who's in this group", a page at a time. */
export const AUDIENCE_PEOPLE_PAGE_SIZE = 20;
/** The first names the audience summary shows, as initials and in words. */
export const AUDIENCE_PREVIEW_SIZE = 2;

/** The console's list: the announcements, or the people a sender's reached. */
export const ListView = {
  announcements: 'announcements',
  reach: 'reach',
} as const;
export type ListView = (typeof ListView)[keyof typeof ListView];

/** The console's status filter: every status, or one. */
export const ALL_STATUSES = '';
export const ALL_KINDS = '';
/** The console's sender filter: everyone, RxDictate's own, or one company's id. */
export const ALL_SENDERS = '';
/** The list's `sponsorId` for RxDictate's own, as `listAnnouncementsQuerySchema` names it. */
export const OWN_SENDER = 'none' satisfies ListAnnouncementsQuery['sponsorId'];

export const ANNOUNCEMENTS_PAGE_SIZE = 20;
export const REGISTRATIONS_PAGE_SIZE = 20;

/** The audience count waits for typing to stop. */
export const AUDIENCE_COUNT_DEBOUNCE_MS = 600;

/** Ties the editor's Save button to its form. */
export const ANNOUNCEMENT_FORM_ID = 'announcement-form';
/** Ties a company's Send button to its form. */
export const COMPANY_ANNOUNCEMENT_FORM_ID = 'company-announcement-form';

/** What each state looks like in the console's list. */
export const STATUS_TONE: Record<
  keyof typeof AnnouncementStatus | 'ended',
  ChipTone
> = {
  draft: 'waiting',
  published: 'ready',
  ended: 'neutral',
  withdrawn: 'overdue',
};

/** Companies offered as a sponsor: one page is every company for a long while. */
export const SPONSOR_PAGE_SIZE = 100;

/** "Add to calendar" saves an .ics file; an event without an end lasts this long. */
export const DEFAULT_EVENT_HOURS = 1;
export const ICS_CONTENT_TYPE = 'text/calendar';
export const CSV_CONTENT_TYPE = 'text/csv';
