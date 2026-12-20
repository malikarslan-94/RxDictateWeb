import type { DrugView, SubmissionSummary } from '@/contract';
import type { ChipTone } from '@/ui';

/** A small label beside a medicine. */
export type MedicineMark = { label: string; tone: ChipTone };

/** One line of a medicine list, ready to show. */
export type DrugListRow = {
  id: string;
  title: string;
  generic: string;
  company: string;
  marks: MedicineMark[];
  /** The national catalog comes from the import; only own items can change. */
  canEdit: boolean;
  /** On the clinic's list: the latest proposal to the national catalog. */
  proposal: SubmissionSummary | null;
  /** A clinic's own item with nothing open about it can be proposed. */
  isProposable: boolean;
  /** RxDictate asked for changes: correct the item, then send it again. */
  canSendAgain: boolean;
  drug: DrugView;
};

/** Which dialog is open over a list. "Add yourself" swaps in for Add. */
export type MedicineDialog =
  | { kind: 'add' }
  | { kind: 'own'; name: string }
  | { kind: 'edit'; drug: DrugView }
  | { kind: 'upload' };

/** A line of an uploaded file that was or will be skipped, and what to fix. */
export type SkippedMedicine = {
  line: number;
  medicine: string;
  problems: string[];
};
