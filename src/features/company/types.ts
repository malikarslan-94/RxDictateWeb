import type { ChipTone } from '@/ui';

/** One of the company's own announcements, as its list shows it. */
export type OwnAnnouncementRow = {
  id: string;
  title: string;
  kind: string;
  dates: string;
  status: { label: string; tone: ChipTone };
  shows: number;
  clicks: number;
  /** How many registered, as the link that lists them reads. */
  registrations: string;
  /** The submission it came from, or null for one RxDictate wrote for the company. */
  submissionId: string | null;
  /** A seminar or an event: who registered can be seen. */
  isDated: boolean;
};
