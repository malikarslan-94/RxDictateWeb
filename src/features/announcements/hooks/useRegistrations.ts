import { useState } from 'react';

import { saveFile } from '@/lib/files';
import { formatE164 } from '@/utils/phone';
import { formatPrintDate } from '@/utils/date';
import { fileSafeName } from '@/utils/text';

import {
  useDownloadRegistrationsMutation,
  useListRegistrationsQuery,
} from '../api';
import { CSV_CONTENT_TYPE, REGISTRATIONS_PAGE_SIZE } from '../constants';
import { announcementsCopy } from '../copy';

const copy = announcementsCopy;

/** Who registered for a seminar or an event, and their list as a CSV. */
export function useRegistrations(id: string, title: string) {
  const [page, setPage] = useState(1);
  const list = useListRegistrationsQuery({
    id,
    page,
    limit: REGISTRATIONS_PAGE_SIZE,
  });
  const [download, downloading] = useDownloadRegistrationsMutation();
  const total = list.data?.total ?? 0;
  const start = (page - 1) * REGISTRATIONS_PAGE_SIZE;

  return {
    rows: (list.data?.items ?? []).map((item) => ({
      id: item.id,
      name: item.name,
      phone: formatE164(item.phone),
      clinic: item.clinic.name,
      at: formatPrintDate(item.registeredAt),
    })),
    isEmpty: !list.isLoading && total === 0,
    showing:
      total > 0
        ? copy.list.showing(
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
        copy.registrations.fileName(fileSafeName(title)),
      );
    },
  };
}
