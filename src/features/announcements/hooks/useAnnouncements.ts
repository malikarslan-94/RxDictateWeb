import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Action } from '@/constants/roles';
import { Routes, announcementPath } from '@/constants/routes';
import type { AnnouncementKind, AnnouncementStatus } from '@/contract';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';

import { useListAnnouncementsQuery } from '../api';
import {
  ALL_KINDS,
  ALL_STATUSES,
  ANNOUNCEMENTS_PAGE_SIZE,
  AnnouncementKind as Kind,
  AnnouncementStatus as Status,
} from '../constants';
import { announcementsCopy } from '../copy';
import { toAnnouncementRow } from '../utils';

const copy = announcementsCopy;

type StatusFilter = AnnouncementStatus | typeof ALL_STATUSES;
type KindFilter = AnnouncementKind | typeof ALL_KINDS;

/** The console's announcements: filter, page, open one, start one. */
export function useAnnouncements() {
  const navigate = useNavigate();
  const canCreate = useCan(Action['announcement.create']);
  const [status, setStatus] = useState<StatusFilter>(ALL_STATUSES);
  const [kind, setKind] = useState<KindFilter>(ALL_KINDS);
  const [page, setPage] = useState(1);
  const list = useListAnnouncementsQuery({
    page,
    limit: ANNOUNCEMENTS_PAGE_SIZE,
    status: status || undefined,
    kind: kind || undefined,
  });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * ANNOUNCEMENTS_PAGE_SIZE;

  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: ALL_STATUSES, label: copy.list.allStatuses },
    ...Object.values(Status).map((value) => ({
      value,
      label: copy.statuses[value],
    })),
  ];

  return {
    statusOptions,
    status,
    setStatus: (next: StatusFilter) => {
      setStatus(next);
      setPage(1);
    },
    kindOptions: [
      { value: ALL_KINDS, label: copy.list.allKinds },
      ...Object.values(Kind).map((value) => ({
        value,
        label: copy.kinds[value],
      })),
    ],
    kind,
    setKind: (next: string) => {
      setKind(next as KindFilter);
      setPage(1);
    },
    rows: (list.data?.items ?? []).map(toAnnouncementRow),
    open: (id: string) => navigate(announcementPath(id)),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    showing:
      total > 0
        ? copy.list.showing(
            start + 1,
            Math.min(start + ANNOUNCEMENTS_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + ANNOUNCEMENTS_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
    canCreate,
    create: () => navigate(Routes.platformAnnouncementNew),
  };
}
