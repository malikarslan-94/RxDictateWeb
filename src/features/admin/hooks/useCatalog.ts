import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Action } from '@/constants/roles';
import { Routes } from '@/constants/routes';
import { useCan } from '@/hooks/useCan';
import { useDebounce } from '@/hooks/useDebounce';
import { messageFor, toApiError } from '@/lib/api';

import { useListCatalogQuery } from '../api';
import {
  ALL_STATUSES,
  CATALOG_PAGE_SIZE,
  CATALOG_SEARCH_DEBOUNCE_MS,
  CATALOG_STATUS_FILTERS,
} from '../constants';
import type { CatalogStatusFilter } from '../constants';
import { adminCopy } from '../copy';
import { toCatalogRow } from '../utils';

const copy = adminCopy.catalog;

/** The national medicine list: search, filter by status, page, and go to loading DRAP's file. */
export function useCatalog() {
  const navigate = useNavigate();
  const canLoad = useCan(Action['drug.catalog.import']);
  const [text, setText] = useState('');
  const [status, setStatus] = useState<CatalogStatusFilter>(ALL_STATUSES);
  const [page, setPage] = useState(1);
  const q = useDebounce(text.trim(), CATALOG_SEARCH_DEBOUNCE_MS);
  const list = useListCatalogQuery({
    q: q || undefined,
    status: status === ALL_STATUSES ? undefined : status,
    page,
    limit: CATALOG_PAGE_SIZE,
  });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * CATALOG_PAGE_SIZE;

  return {
    canLoad,
    openLoad: () => navigate(Routes.platformCatalogImport),
    text,
    setText: (next: string) => {
      setText(next);
      setPage(1);
    },
    statusOptions: CATALOG_STATUS_FILTERS.map((value) => ({
      value,
      label: copy.statuses[value],
    })),
    status,
    setStatus: (next: CatalogStatusFilter) => {
      setStatus(next);
      setPage(1);
    },
    rows: (list.data?.items ?? []).map(toCatalogRow),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    emptyText: q || status !== ALL_STATUSES ? copy.noMatch : copy.empty,
    showing:
      total > 0
        ? copy.showing(
            start + 1,
            Math.min(start + CATALOG_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + CATALOG_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
  };
}
