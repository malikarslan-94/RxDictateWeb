import type {
  AnnouncementCta,
  AnnouncementKind,
  AnnouncementRegistrationView,
  AnnouncementSlotView,
  AnnouncementStatus,
  AnnouncementView,
} from '@/contract';
import type { ChipTone } from '@/ui';

export type AnnouncementSearch = {
  page: number;
  limit: number;
  status?: AnnouncementStatus;
  kind?: AnnouncementKind;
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
