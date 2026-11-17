import { useState } from 'react';

import {
  announcementsCopy,
  toRegistrationLine,
} from '@/features/announcements';
import type { RegistrationList } from '@/features/announcements';
import { saveFile } from '@/lib/files';
import { fileSafeName } from '@/utils/text';

import {
  useDownloadOwnRegistrationsMutation,
  useListOwnRegistrationsQuery,
} from '../api';
import { CSV_CONTENT_TYPE, REGISTRATIONS_PAGE_SIZE } from '../constants';
import { companyCopy } from '../copy';

/** Who registered for one of the company's own seminars or events, and their CSV. */
export function useOwnRegistrations(
  id: string,
  title: string,
): RegistrationList {
  const [page, setPage] = useState(1);
  const list = useListOwnRegistrationsQuery({
    id,
    page,
    limit: REGISTRATIONS_PAGE_SIZE,
  });
  const [download, downloading] = useDownloadOwnRegistrationsMutation();
  const total = list.data?.total ?? 0;
  const start = (page - 1) * REGISTRATIONS_PAGE_SIZE;

  return {
    rows: (list.data?.items ?? []).map(toRegistrationLine),
    isEmpty: !list.isLoading && total === 0,
    showing:
      total > 0
        ? companyCopy.announcements.showing(
            start + 1,
            Math.min(start + REGISTRATIONS_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + REGISTRATIONS_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
    canDownload: total > 0,
    isDownloading: downloading.isLoading,
    download: async () => {
      const result = await download(id);
      if ('error' in result) return;
      saveFile(
        new Blob([result.data], { type: CSV_CONTENT_TYPE }),
        announcementsCopy.registrations.fileName(fileSafeName(title)),
      );
    },
  };
}
