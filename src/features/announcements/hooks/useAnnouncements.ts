import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { Action } from '@/constants/roles';
import {
  AnnouncementsParam,
  Routes,
  announcementPath,
} from '@/constants/routes';
import type { AnnouncementKind, AnnouncementStatus } from '@/contract';
import { useListCompaniesQuery } from '@/features/admin';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';

import { useListAnnouncementsQuery } from '../api';
import {
  ALL_KINDS,
  ALL_SENDERS,
  ALL_STATUSES,
  ANNOUNCEMENTS_PAGE_SIZE,
  AnnouncementKind as Kind,
  AnnouncementStatus as Status,
  ListView,
  OWN_SENDER,
  SPONSOR_PAGE_SIZE,
} from '../constants';
import { announcementsCopy } from '../copy';
import { toAnnouncementRow } from '../utils';
import { usePersonFilter } from './usePersonFilter';

const copy = announcementsCopy;

type StatusFilter = AnnouncementStatus | typeof ALL_STATUSES;
type KindFilter = AnnouncementKind | typeof ALL_KINDS;

/**
 * The console's announcements: filter by status, kind, sender and one
 * doctor, page, open one, start one. For one sender, whoever may see people
 * can switch to who its announcements reached. A link may name the sender.
 */
export function useAnnouncements() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const canCreate = useCan(Action['announcement.create']);
  const [status, setStatus] = useState<StatusFilter>(ALL_STATUSES);
  const [kind, setKind] = useState<KindFilter>(ALL_KINDS);
  const [sender, setSender] = useState(
    () => params.get(AnnouncementsParam.sponsor) ?? ALL_SENDERS,
  );
  const [view, setView] = useState<ListView>(ListView.announcements);
  const [page, setPage] = useState(1);
  const restart = () => setPage(1);
  const person = usePersonFilter(restart);
  const canSeeReach = person.canFilter && sender !== ALL_SENDERS;
  const isReach = canSeeReach && view === ListView.reach;
  const list = useListAnnouncementsQuery(
    {
      page,
      limit: ANNOUNCEMENTS_PAGE_SIZE,
      status: status || undefined,
      kind: kind || undefined,
      sponsorId: sender || undefined,
      userId: person.userId,
    },
    { skip: isReach },
  );
  const companies = useListCompaniesQuery({
    q: '',
    page: 1,
    limit: SPONSOR_PAGE_SIZE,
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
      restart();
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
      restart();
    },
    senderOptions: [
      { value: ALL_SENDERS, label: copy.list.allSenders },
      { value: OWN_SENDER, label: copy.list.ownSender },
      ...(companies.data?.items ?? []).map((company) => ({
        value: company.id,
        label: company.name,
      })),
    ],
    sender,
    setSender: (next: string) => {
      setSender(next);
      restart();
    },
    person,
    canSeeReach,
    viewOptions: Object.values(ListView).map((value) => ({
      value,
      label: copy.list.views[value],
    })),
    view: isReach ? ListView.reach : ListView.announcements,
    setView,
    /** The sender whose reach shows instead of the list, if any. */
    reachSender: isReach ? sender : null,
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

export type AnnouncementList = ReturnType<typeof useAnnouncements>;
