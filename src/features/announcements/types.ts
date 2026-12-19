import type {
  AnnouncementCta,
  AnnouncementKind,
  AnnouncementPersonView,
  AnnouncementReachRow,
  AnnouncementRegistrationView,
  AnnouncementSlotView,
  AnnouncementStatus,
  AnnouncementView,
  ListAnnouncementsQuery,
} from '@/contract';
import type { ChipTone } from '@/ui';

import type { AnnouncementFormState } from './hooks/useAnnouncementForm';

export type AnnouncementSearch = {
  page: number;
  limit: number;
  status?: AnnouncementStatus;
  kind?: AnnouncementKind;
  /** A company's id, or OWN_SENDER for RxDictate's own. */
  sponsorId?: ListAnnouncementsQuery['sponsorId'];
  /** One person: what they're in the audience of, or were shown. */
  userId?: string;
};

/** Exactly one of a sender (a company, or OWN_SENDER) and one announcement. */
export type ReachSearch = {
  sponsorId?: string;
  announcementId?: string;
  page: number;
  limit: number;
};

export type ReachPage = { items: AnnouncementReachRow[]; total: number };

export type OwnProductSearch = { q: string; page: number; limit: number };

/**
 * What the editor's sections draw from: the console's form, or a company's,
 * which has no sponsor to choose and no slots, priority or cap.
 */
export type EditorForm = Pick<
  AnnouncementFormState,
  | 'control'
  | 'image'
  | 'product'
  | 'isProduct'
  | 'kindOptions'
  | 'ctaOptions'
  | 'roleOptions'
  | 'specialtyOptions'
  | 'provinceOptions'
  | 'reach'
  | 'pickedOutNote'
> & {
  /** Null when the sender is the sponsor. */
  sponsorOptions: AnnouncementFormState['sponsorOptions'] | null;
  sponsorPlaceholder: string;
  /** Null when RxDictate chooses where it shows. */
  placementOptions: AnnouncementFormState['placementOptions'] | null;
  /** "See who" for the console; null on a company's form, which never names people. */
  audienceList: AnnouncementFormState['audienceList'] | null;
};

/** A clinic member in the console: their name, and where they work. */
export type PersonRow = { id: string; name: string; detail: string | null };

/** One line of "who it reached". */
export type ReachLine = {
  id: string;
  name: string;
  detail: string | null;
  phone: string;
  announcements: number;
  shows: number;
  clicks: number;
  dismissed: number;
  lastShown: string;
};

/** Everyone an audience reaches now, a page at a time. */
export type AudiencePeoplePage = {
  items: AnnouncementPersonView[];
  total: number;
};

/** One line of "who's in this group". */
export type AudienceLine = {
  id: string;
  name: string;
  detail: string | null;
  roles: string;
  phone: string;
};

/** One person's record of one announcement, on the console's list when filtered by them. */
export type PersonMark = { seen: string; clicks: number; actions: string };

/** One registration, as a table shows it. */
export type RegistrationLine = {
  id: string;
  name: string;
  phone: string;
  clinic: string;
  at: string;
};

/** Who registered, a page at a time, and their CSV: the console's or a company's. */
export type RegistrationList = {
  rows: RegistrationLine[];
  isEmpty: boolean;
  showing: string;
  canGoBack: boolean;
  canGoOn: boolean;
  previous: () => void;
  next: () => void;
  canDownload: boolean;
  isDownloading: boolean;
  download: () => Promise<void>;
};

export type AnnouncementPage = { items: AnnouncementView[]; total: number };

export type RegistrationSearch = { id: string; page: number; limit: number };

export type RegistrationPage = {
  items: AnnouncementRegistrationView[];
  total: number;
};

/** One announcement as a slot draws it: every line already worded. */
export type SlotItem = {
  id: string;
  kind: AnnouncementKind;
  kindLabel: string;
  title: string;
  body: string;
  imageUrl: string | null;
  /** "Sponsored by …", "Sponsored", or null for RxDictate's own. */
  sponsorLine: string | null;
  /** A product's name, as doctors see it. */
  productName: string | null;
  /** "Tue 20 Nov, 5:00 pm" for a seminar or an event. */
  when: string | null;
  /** The place, "Online", or both. */
  where: string | null;
  link: string | null;
  cta: AnnouncementCta;
  /** A seminar or event that hasn't started: it takes a reminder and a registration. */
  isUpcoming: boolean;
  isReminded: boolean;
  isRegistered: boolean;
  view: AnnouncementSlotView;
};

export type StatusMark = { label: string; tone: ChipTone };

/** One line of the console's list. */
export type AnnouncementRow = {
  id: string;
  title: string;
  kind: string;
  from: string;
  window: string;
  status: StatusMark;
  /** Filled when the list is filtered by one person. */
  person: PersonMark | null;
};

/** The small print above an announcement, as AnnouncementMeta draws it. */
export type MetaLines = Pick<
  SlotItem,
  'kindLabel' | 'sponsorLine' | 'productName' | 'when' | 'where'
>;

/** The editor's preview: the announcement as Today's banner would show it. */
export type PreviewItem = MetaLines & {
  title: string;
  body: string;
  imageUrl: string | null;
  /** The button's label, or null for none. */
  ctaLabel: string | null;
};

/** A medicine a product announcement can promote, or the one it does. */
export type ProductRow = {
  id: string;
  name: string;
  /** Its form and composition, when the search gave them. */
  detail: string | null;
};
