import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Action, OrganisationStatus } from '@/constants/roles';
import { platformCompanyPath } from '@/constants/routes';
import { useCan } from '@/hooks/useCan';
import { useDebounce } from '@/hooks/useDebounce';
import { messageFor, toApiError } from '@/lib/api';

import { useListCompaniesQuery } from '../api';
import {
  ALL_STATUSES,
  COMPANIES_PAGE_SIZE,
  COMPANY_SEARCH_DEBOUNCE_MS,
  COMPANY_STATUS_FILTERS,
} from '../constants';
import type { CompanyStatusFilter } from '../constants';
import { adminCopy } from '../copy';
import { placeOf } from '../utils';

const copy = adminCopy.companies;

/** Every company RxDictate has let in: search, filter, page, and add one. */
export function useCompanies() {
  const navigate = useNavigate();
  const canAdd = useCan(Action['company.create']);
  const [text, setText] = useState('');
  const [status, setStatus] = useState<CompanyStatusFilter>(ALL_STATUSES);
  const [page, setPage] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const q = useDebounce(text.trim(), COMPANY_SEARCH_DEBOUNCE_MS);
  const list = useListCompaniesQuery({
    q,
    status: status === ALL_STATUSES ? undefined : status,
    page,
    limit: COMPANIES_PAGE_SIZE,
  });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * COMPANIES_PAGE_SIZE;

  return {
    text,
    setText: (next: string) => {
      setText(next);
      setPage(1);
    },
    statusOptions: COMPANY_STATUS_FILTERS.map((value) => ({
      value,
      label: copy.statuses[value],
    })),
    status,
    setStatus: (next: CompanyStatusFilter) => {
      setStatus(next);
      setPage(1);
    },
    rows: (list.data?.items ?? []).map((company) => ({
      id: company.id,
      name: company.name,
      place: placeOf(company),
      licence: company.drapLicenceNo,
      status: copy.statuses[company.status],
      isSuspended: company.status === OrganisationStatus.suspended,
    })),
    open: (id: string) => navigate(platformCompanyPath(id)),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    emptyText: q ? copy.noMatch : copy.empty,
    showing:
      total > 0
        ? copy.showing(
            start + 1,
            Math.min(start + COMPANIES_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + COMPANIES_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
    canAdd,
    isAdding,
    openAdd: () => setIsAdding(true),
    closeAdd: () => setIsAdding(false),
  };
}
