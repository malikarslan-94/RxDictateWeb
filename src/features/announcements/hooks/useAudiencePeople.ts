import { useState } from 'react';

import type { AnnouncementAudience } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { useListAudiencePeopleQuery } from '../api';
import { AUDIENCE_PEOPLE_PAGE_SIZE } from '../constants';
import { announcementsCopy } from '../copy';
import { toAudienceLine } from '../personValues';

const copy = announcementsCopy;

/** Everyone an audience reaches now, by name, a page at a time. */
export function useAudiencePeople(audience: AnnouncementAudience) {
  const [page, setPage] = useState(1);
  const list = useListAudiencePeopleQuery({
    audience,
    page,
    limit: AUDIENCE_PEOPLE_PAGE_SIZE,
  });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * AUDIENCE_PEOPLE_PAGE_SIZE;

  return {
    rows: (list.data?.items ?? []).map(toAudienceLine),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    showing:
      total > 0
        ? copy.list.showing(
            start + 1,
            Math.min(start + AUDIENCE_PEOPLE_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + AUDIENCE_PEOPLE_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
  };
}
