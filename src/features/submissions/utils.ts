import { commonCopy } from '@/constants/copy';
import type { DrugView, SubmissionStatus, SubmissionView } from '@/contract';
import { formatPrintDate } from '@/utils/date';

import { STATUS_TONE, SubmissionType } from './constants';
import { submissionsCopy as copy } from './copy';
import type {
  CompareRow,
  HistoryRow,
  StatusMark,
  SubmissionRow,
} from './types';

const text = (value: unknown): string | null =>
  typeof value === 'string' ? value : null;

const formLabel = (value: string | null): string | null =>
  value && value in commonCopy.medicineForms
    ? commonCopy.medicineForms[value as keyof typeof commonCopy.medicineForms]
    : value;

export function statusMark(status: SubmissionStatus): StatusMark {
  return { label: copy.statuses[status], tone: STATUS_TONE[status] };
}

/** What a submission is about, in a few words. */
export function submissionTitle(
  view: SubmissionView,
  current: DrugView | null = null,
): string {
  // An announcement is named by its own title, never by a subject.
  if (view.type === SubmissionType['announcement.create']) {
    return text(view.payload.title) ?? copy.untitledAnnouncement;
  }
  if (view.subject) {
    return [view.subject.brand, view.subject.strength]
      .filter(Boolean)
      .join(' ');
  }
  const brand = text(view.payload.brand) ?? current?.brand;
  if (brand) return brand;
  const registrationNo = text(view.payload.registrationNo);
  if (view.type === SubmissionType['drug.claim'] && registrationNo) {
    return copy.claimTitle(registrationNo);
  }
  return copy.untitled;
}

export function toSubmissionRow(view: SubmissionView): SubmissionRow {
  return {
    id: view.id,
    title: submissionTitle(view),
    type: copy.types[view.type],
    from: view.organisation.name,
    status: statusMark(view.status),
    sent: formatPrintDate(view.submittedAt),
    view,
  };
}

/**
 * The payload beside the live row, field by field. A payload names the
 * composition `composition`, a proposal `generic`, as the catalog does.
 */
export function compareRows(
  view: SubmissionView,
  current: DrugView | null,
): CompareRow[] {
  const asked = view.payload;
  const fields: {
    key: keyof typeof copy.fields;
    asked: unknown;
    now: unknown;
  }[] = [
    { key: 'brand', asked: asked.brand, now: current?.brand },
    {
      key: 'composition',
      asked: asked.composition ?? asked.generic,
      now: current?.generic,
    },
    { key: 'strength', asked: asked.strength, now: current?.strength },
    {
      key: 'form',
      asked: formLabel(text(asked.form)),
      now: formLabel(current?.form ?? null),
    },
    { key: 'pack', asked: asked.pack, now: current?.pack },
    { key: 'company', asked: asked.company, now: current?.company },
    {
      key: 'registrationNo',
      asked: asked.registrationNo,
      now: current?.drapRegNo,
    },
  ];
  return fields
    .map((field) => {
      const now = text(field.now) ?? '';
      const wanted = text(field.asked);
      return {
        key: field.key,
        label: copy.fields[field.key],
        now,
        asked: wanted,
        isChanged: current !== null && wanted !== null && wanted !== now,
      };
    })
    .filter((row) => row.now || row.asked);
}

export function historyRows(view: SubmissionView): HistoryRow[] {
  return view.history.map((entry, index) => ({
    key: `${entry.step}-${index}`,
    step: copy.steps[entry.step],
    at: formatPrintDate(entry.at),
    note: entry.note ?? '',
  }));
}
