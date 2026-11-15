import {
  announcementCtaSchema,
  announcementEventTypeSchema,
  announcementKindSchema,
  announcementPlacementSchema,
  announcementStatusSchema,
  audienceRoleSchema,
} from '@/contract';
import type { ChipTone } from '@/ui';

export const AnnouncementKind = announcementKindSchema.enum;
export const AnnouncementCta = announcementCtaSchema.enum;
export const AnnouncementStatus = announcementStatusSchema.enum;
export const Placement = announcementPlacementSchema.enum;
export const AnnouncementEvent = announcementEventTypeSchema.enum;
export const AudienceRole = audienceRoleSchema.enum;

/**
 * The kinds the console can start. A product needs a national medicine
 * picked, and the console can't search the catalog yet.
 * TODO(backend): docs/backend-requests/web-client.md §20, a medicine search
 * for the console.
 */
export const NEW_KINDS = [
  AnnouncementKind.seminar,
  AnnouncementKind.event,
  AnnouncementKind.update,
] as const;

/** The console's status filter: every status, or one. */
export const ALL_STATUSES = '';
export const ALL_KINDS = '';

export const ANNOUNCEMENTS_PAGE_SIZE = 20;
export const REGISTRATIONS_PAGE_SIZE = 20;

/** The audience count waits for typing to stop. */
export const AUDIENCE_COUNT_DEBOUNCE_MS = 600;

/** Ties the editor's Save button to its form. */
export const ANNOUNCEMENT_FORM_ID = 'announcement-form';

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
