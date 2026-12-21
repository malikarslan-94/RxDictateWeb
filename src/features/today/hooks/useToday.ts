import { useState } from 'react';
import { useNavigate } from 'react-router';

import { commonCopy } from '@/constants/copy';
import { MINUTES_PER_HOUR, MS_PER_MINUTE } from '@/constants/dates';
import { Role } from '@/constants/roles';
import { consultPath } from '@/constants/routes';
import { VisitStatus } from '@/constants/visits';
import { membershipStatusSchema } from '@/contract';
import {
  scheduleLine,
  toLocationForm,
  useGetMeQuery,
  useListLocationsQuery,
} from '@/features/clinic';
import { useInbox } from '@/features/notifications';
import { useListMembersQuery } from '@/features/team';
import {
  countByStatus,
  inQueueOrder,
  toQueue,
  useListTodayVisitsQuery,
} from '@/features/visits';
import type { QueueEntry } from '@/features/visits';
import { useNow } from '@/hooks/useNow';
import { messageFor, toApiError } from '@/lib/api';
import { selectIsLiveInterrupted } from '@/lib/realtime';
import { selectActiveLocationId } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';
import { formatClockTime, formatLongDate } from '@/utils/date';
import { firstName } from '@/utils/text';

import { TodayFilter, WAIT_TICK_MS } from '../constants';
import { todayCopy } from '../copy';
import type { TodayRow } from '../types';
import { dayStats, filterFor, greetingPeriod, toTodayRow } from '../utils';
import { useDueFollowUps } from './useDueFollowUps';
import { useUpNext } from './useUpNext';

const copy = todayCopy.list;

/**
 * The doctor's Today: who's waiting, who's in, what the assistant did, and
 * the next patient one click away. Ctrl K searches every patient.
 */
export function useToday() {
  const navigate = useNavigate();
  const now = useNow(WAIT_TICK_MS);
  const me = useGetMeQuery();
  const locations = useListLocationsQuery();
  const locationId = useAppSelector(selectActiveLocationId);
  const members = useListMembersQuery();
  const visits = useListTodayVisitsQuery();
  const inbox = useInbox();
  const isLiveInterrupted = useAppSelector(selectIsLiveInterrupted);
  const [isPicking, setIsPicking] = useState(false);
  const [filter, setFilter] = useState<TodayFilter>(TodayFilter.All);
  const followUps = useDueFollowUps(now);

  const location = locations.data?.find((place) => place.id === locationId);
  const hours = location ? toLocationForm(location) : null;
  const assistant =
    members.data?.find(
      (member) =>
        member.role === Role.pa &&
        member.status === membershipStatusSchema.enum.active &&
        member.locationIds.includes(locationId ?? ''),
    ) ?? null;
  const assistantName = assistant ? firstName(assistant.name) : null;

  const queue = toQueue(visits.data ?? []);
  const counts = countByStatus(queue);
  const open = (entry: QueueEntry) =>
    navigate(consultPath(entry.patientId, entry.id));
  const waitedFor = (entry: QueueEntry) => {
    const minutes = Math.max(
      0,
      Math.floor(
        (now.getTime() - entry.statusChangedAt.getTime()) / MS_PER_MINUTE,
      ),
    );
    return minutes < MINUTES_PER_HOUR
      ? commonCopy.time.minutes(minutes)
      : formatClockTime(entry.statusChangedAt);
  };

  const shown = [...queue]
    .sort(inQueueOrder)
    .filter(
      (entry) =>
        filter === TodayFilter.All || filterFor(entry.status) === filter,
    );
  const rows: TodayRow[] = shown.map((entry) =>
    toTodayRow(entry, waitedFor(entry), () => open(entry)),
  );

  const waiting = [...queue]
    .filter((entry) => entry.status === VisitStatus.waiting)
    .sort(inQueueOrder);
  const next = waiting[0] ?? null;
  const longest = [...waiting].sort(
    (a, b) => a.statusChangedAt.getTime() - b.statusChangedAt.getTime(),
  )[0];
  const upNext = useUpNext(next, next ? waitedFor(next) : '', () => {
    if (next) open(next);
  });
  const drafts = queue.filter(
    (entry) => entry.status === VisitStatus.with_doctor,
  );
  const name = firstName(me.data?.name ?? '');

  return {
    meta: todayCopy.meta([
      formatLongDate(now),
      location?.name ?? '',
      hours && location?.timings.length
        ? scheduleLine([], hours.opensAt, hours.closesAt)
        : '',
    ]),
    greeting: todayCopy.greet(
      todayCopy.greeting[greetingPeriod(now)],
      name ? todayCopy.doctorName(name) : '',
    ),
    ...dayStats(
      queue.length,
      counts,
      longest ? waitedFor(longest) : null,
      drafts.length === 1 ? drafts[0].name : null,
    ),
    filter: {
      value: filter,
      change: setFilter,
      options: [
        {
          value: TodayFilter.All,
          label: copy.filters.all,
          count: queue.length,
        },
        {
          value: TodayFilter.Waiting,
          label: copy.filters.waiting,
          count: counts.waiting,
        },
        {
          value: TodayFilter.Drafts,
          label: copy.filters.drafts,
          count: counts.withDoctor,
        },
        {
          value: TodayFilter.Done,
          label: copy.filters.done,
          count: counts.seen,
        },
      ].map((option) => ({
        value: option.value,
        label: copy.filters.withCount(option.label, option.count),
      })),
    },
    isEmpty: queue.length === 0,
    live: {
      label: isLiveInterrupted
        ? commonCopy.reconnecting
        : copy.live(assistantName),
      isInterrupted: isLiveInterrupted,
    },
    rows,
    isLoading: visits.isLoading,
    error: visits.error ? messageFor(toApiError(visits.error)) : undefined,
    retry: visits.refetch,
    next: upNext,
    followUps,
    inbox,
    isPicking,
    openPicker: () => setIsPicking(true),
    closePicker: () => setIsPicking(false),
  };
}
