import type { ChipTone, IconName } from '@/ui';

/** One row of Today's list, ready to show. */
export type TodayRow = {
  id: string;
  token: number;
  name: string;
  /** "31 · F · MR-10188". */
  details: string;
  /** "Fever 3 days"; empty when none was given. */
  reason: string;
  /** "10:20 am". */
  added: string;
  /** "10:20 am · Fever 3 days": both under the name when there's no room for their columns. */
  visitLine: string;
  status: { label: string; tone: ChipTone; icon: IconName };
  /** Start, Continue or View, and where it goes. */
  action: {
    label: string;
    kind: 'start' | 'continue' | 'view';
    open: () => void;
  };
  isCurrent: boolean;
};

/** The next patient, with what the doctor should know before calling them in. */
export type UpNext = {
  token: number;
  name: string;
  /** "34 · F · MR-10021". */
  details: string;
  reason: string;
  /** "18 min". */
  waited: string;
  allergies: string[];
  noKnownAllergies: boolean;
  conditions: string[];
  hasVitals: boolean;
  start: () => void;
};

/** One follow-up due today or already late, on Today's side card. */
export type DueFollowUp = {
  id: string;
  name: string;
  /** "46 · F · Migraine review". */
  line: string;
  isOverdue: boolean;
};
