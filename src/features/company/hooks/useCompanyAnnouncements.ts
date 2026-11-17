import { useState } from 'react';
import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router';

import { Routes, companySubmissionPath } from '@/constants/routes';
import { messageFor, toApiError } from '@/lib/api';

import { useGetOwnCompanyQuery, useListOwnAnnouncementsQuery } from '../api';
import { ANNOUNCEMENTS_PAGE_SIZE } from '../constants';
import { companyCopy } from '../copy';
import type { OwnAnnouncementRow } from '../types';
import { allowanceText, toOwnAnnouncementRow } from '../utils';

const copy = companyCopy.announcements;

/**
 * The company's own announcements, with totals only: sending a new one, its
 * allowance, opening the review one came from, and who registered for one.
 */
export function useCompanyAnnouncements() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const list = useListOwnAnnouncementsQuery({
    page,
    limit: ANNOUNCEMENTS_PAGE_SIZE,
  });
  const company = useGetOwnCompanyQuery();
  const [registrationsOf, setRegistrationsOf] =
    useState<OwnAnnouncementRow | null>(null);
  const total = list.data?.total ?? 0;
  const start = (page - 1) * ANNOUNCEMENTS_PAGE_SIZE;

  return {
    allowance: company.data
      ? allowanceText(company.data.announcementAllowance)
      : null,
    rows: (list.data?.items ?? []).map(toOwnAnnouncementRow).map((row) => {
      const submissionId = row.submissionId;
      return {
        ...row,
        /** The review it came from; one RxDictate wrote has none. */
        open: submissionId
          ? () => navigate(companySubmissionPath(submissionId))
          : undefined,
        /** A link inside the row: it doesn't open the row as well. */
        showRegistrations: (event: MouseEvent) => {
          event.stopPropagation();
          setRegistrationsOf(row);
        },
      };
    }),
    create: () => navigate(Routes.companyAnnouncementNew),
    registrationsOf,
    closeRegistrations: () => setRegistrationsOf(null),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    showing:
      total > 0
        ? copy.showing(
            start + 1,
            Math.min(start + ANNOUNCEMENTS_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + ANNOUNCEMENTS_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
  };
}
