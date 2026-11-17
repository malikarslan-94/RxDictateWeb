import { useState } from 'react';

import { messageFor, toApiError } from '@/lib/api';

import { useListReachQuery } from '../api';
import { REACH_PAGE_SIZE } from '../constants';
import { announcementsCopy } from '../copy';
import { toReachLine } from '../personValues';

const copy = announcementsCopy;

/**
 * Who was shown a sender's announcements (`sponsorId`, a company or
 * OWN_SENDER), or one announcement's: person by person, most shows first.
 */
export function useReach(search: {
  sponsorId?: string;
  announcementId?: string;
}) {
  const [page, setPage] = useState(1);
  const list = useListReachQuery({ ...search, page, limit: REACH_PAGE_SIZE });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * REACH_PAGE_SIZE;

  return {
    /** A sender's list counts how many of its announcements each person saw. */
    isSender: search.sponsorId !== undefined,
    rows: (list.data?.items ?? []).map(toReachLine),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    showing:
      total > 0
        ? copy.list.showing(
            start + 1,
            Math.min(start + REACH_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + REACH_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
  };
}
