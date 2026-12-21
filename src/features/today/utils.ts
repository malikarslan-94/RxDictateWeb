import { VisitStatus } from '@/constants/visits';
import type { VisitStatus as VisitStatusValue } from '@/contract';
import type { QueueEntry, countByStatus } from '@/features/visits';
import { formatClockTime } from '@/utils/date';

import {
  AFTERNOON_STARTS_AT,
  EVENING_STARTS_AT,
  GreetingPeriod,
  TodayFilter,
} from './constants';
import { todayCopy } from './copy';
import type { TodayRow } from './types';

const copy = todayCopy.list;

export function greetingPeriod(now: Date): GreetingPeriod {
  const hour = now.getHours();
  if (hour < AFTERNOON_STARTS_AT) return GreetingPeriod.Morning;
  if (hour < EVENING_STARTS_AT) return GreetingPeriod.Afternoon;
  return GreetingPeriod.Evening;
}

/** The tab a visit shows under, besides All. */
export function filterFor(status: VisitStatusValue): TodayFilter {
  if (status === VisitStatus.waiting) return TodayFilter.Waiting;
  if (status === VisitStatus.with_doctor) return TodayFilter.Drafts;
  return TodayFilter.Done;
}

/** One row of Today's list: where the visit stands and the next step for it. */
export function toTodayRow(
  entry: QueueEntry,
  waited: string,
  open: () => void,
): TodayRow {
  const isDone = entry.status === VisitStatus.done;
  const isDraft = entry.status === VisitStatus.with_doctor;
  return {
    id: entry.id,
    token: entry.token,
    name: entry.name,
    details: [entry.details, entry.mrNo].filter(Boolean).join(' · '),
    reason: entry.reason,
    added: formatClockTime(entry.arrivedAt),
    visitLine: todayCopy.meta([formatClockTime(entry.arrivedAt), entry.reason]),
    status: isDone
      ? { label: copy.approved, tone: 'ready', icon: 'check' }
      : isDraft
        ? { label: copy.draftOpen, tone: 'active', icon: 'pencil' }
        : { label: copy.waiting(waited), tone: 'waiting', icon: 'clock' },
    action: {
      label: isDone ? copy.view : isDraft ? copy.continue : copy.start,
      kind: isDone ? 'view' : isDraft ? 'continue' : 'start',
      open,
    },
    isCurrent: isDraft,
  };
}

/**
 * The day in numbers over the list: the four counts and the progress bar.
 * `longestWait` and `draftName` add a hint under Waiting and Draft open.
 */
export function dayStats(
  total: number,
  counts: ReturnType<typeof countByStatus>,
  longestWait: string | null,
  draftName: string | null,
) {
  const stats = todayCopy.stats;
  return {
    stats: [
      {
        key: 'today',
        value: total,
        label: stats.today,
        tone: 'default',
        hint: stats.seenAndLeft(counts.seen, total - counts.seen),
      },
      {
        key: 'waiting',
        value: counts.waiting,
        label: stats.waiting,
        tone: 'warning',
        hint: longestWait ? stats.longestWait(longestWait) : undefined,
      },
      {
        key: 'draft',
        value: counts.withDoctor,
        label: stats.draft,
        tone: 'primary',
        hint: draftName ?? undefined,
      },
      {
        key: 'approved',
        value: counts.seen,
        label: stats.approved,
        tone: 'default',
      },
    ] as const,
    progress: {
      label: stats.progress,
      summary: stats.progressSummary(
        counts.seen,
        counts.withDoctor,
        counts.waiting,
      ),
      parts: [
        { key: 'done', value: counts.seen, tone: 'ready' },
        { key: 'drafts', value: counts.withDoctor, tone: 'draft' },
        { key: 'waiting', value: counts.waiting, tone: 'waiting' },
      ] as const,
    },
  };
}
