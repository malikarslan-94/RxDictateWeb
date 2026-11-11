import type { SubmissionView } from '@/contract';
import type { ChipTone } from '@/ui';

/** A status as it's shown. */
export type StatusMark = { label: string; tone: ChipTone };

/** One submission in a list, ready to show. */
export type SubmissionRow = {
  id: string;
  title: string;
  type: string;
  from: string;
  status: StatusMark;
  sent: string;
  view: SubmissionView;
};

/** One line of "what it asks for": a field, as it is now and as asked. */
export type CompareRow = {
  key: string;
  label: string;
  now: string;
  /** Null when the submission doesn't touch this field. */
  asked: string | null;
  isChanged: boolean;
};

/** One step of a submission's history. */
export type HistoryRow = {
  key: string;
  step: string;
  at: string;
  note: string;
};
