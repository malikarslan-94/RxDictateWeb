import { submissionStatusSchema, submissionTypeSchema } from '@/contract';
import type { SubmissionStatus as ContractSubmissionStatus } from '@/contract';
import type { ChipTone } from '@/ui';

/** `SubmissionStatus.pending`, `.changesRequested`, `.approved`… */
export const SubmissionStatus = submissionStatusSchema.enum;
export type SubmissionStatus = ContractSubmissionStatus;

/** `SubmissionType['drug.create']`, `['drug.propose']`… */
export const SubmissionType = submissionTypeSchema.enum;

/** Each status in the colour that means it: waiting is in progress, changes need the sender. */
export const STATUS_TONE: Record<SubmissionStatus, ChipTone> = {
  pending: 'active',
  changesRequested: 'waiting',
  approved: 'ready',
  rejected: 'overdue',
  withdrawn: 'neutral',
};

/** "Open" lists every status, open ones first; the rest pick one. */
export const OPEN_FILTER = 'open';
export const STATUS_FILTERS = [
  OPEN_FILTER,
  ...submissionStatusSchema.options,
] as const;
export type StatusFilter = (typeof STATUS_FILTERS)[number];

/** "All types" in the type filter. */
export const ALL_TYPES = '';

export const SUBMISSIONS_PAGE_SIZE = 20;

/** Why a note is asked for: a rejection, or what to change. */
export const NoteMode = { reject: 'reject', changes: 'changes' } as const;
export type NoteMode = (typeof NoteMode)[keyof typeof NoteMode];

export const NOTE_FORM_ID = 'submission-note-form';
