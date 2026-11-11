import { useState } from 'react';
import { useSearchParams } from 'react-router';

import { QueueParam } from '@/constants/routes';
import type { SubmissionType as ContractSubmissionType } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { useListSubmissionsQuery } from '../api';
import {
  ALL_TYPES,
  OPEN_FILTER,
  STATUS_FILTERS,
  SUBMISSIONS_PAGE_SIZE,
  SubmissionType,
} from '../constants';
import type { StatusFilter } from '../constants';
import { submissionsCopy as copy } from '../copy';
import { toSubmissionRow } from '../utils';

/**
 * A page of submissions: a reviewer's whole queue, or one organisation's own.
 * A link may narrow it to one organisation or one CSV upload.
 */
export function useSubmissionList() {
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState<StatusFilter>(OPEN_FILTER);
  const [type, setType] = useState<string>(ALL_TYPES);
  const [page, setPage] = useState(1);
  const organisationId = params.get(QueueParam.organisation) ?? undefined;
  const uploadId = params.get(QueueParam.upload) ?? undefined;

  const list = useListSubmissionsQuery({
    status: status === OPEN_FILTER ? undefined : status,
    type: type === ALL_TYPES ? undefined : (type as ContractSubmissionType),
    organisationId,
    uploadId,
    page,
    limit: SUBMISSIONS_PAGE_SIZE,
  });
  const total = list.data?.total ?? 0;
  const start = (page - 1) * SUBMISSIONS_PAGE_SIZE;
  const restart = () => setPage(1);

  return {
    statusOptions: STATUS_FILTERS.map((value) => ({
      value,
      label: value === OPEN_FILTER ? copy.filters.open : copy.statuses[value],
    })),
    status,
    setStatus: (next: StatusFilter) => {
      setStatus(next);
      restart();
    },
    typeOptions: [
      { value: ALL_TYPES, label: copy.filters.allTypes },
      ...Object.values(SubmissionType).map((value) => ({
        value,
        label: copy.types[value],
      })),
    ],
    type,
    setType: (next: string) => {
      setType(next);
      restart();
    },
    narrowedTo: uploadId
      ? copy.filters.oneUpload
      : organisationId
        ? copy.filters.oneOrganisation
        : null,
    showAll: () => setParams({}),
    rows: (list.data?.items ?? []).map(toSubmissionRow),
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    showing:
      total > 0
        ? copy.queue.showing(
            start + 1,
            Math.min(start + SUBMISSIONS_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + SUBMISSIONS_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
  };
}
