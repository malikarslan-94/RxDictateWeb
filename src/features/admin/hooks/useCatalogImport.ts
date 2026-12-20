import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate } from 'react-router';

import { Routes } from '@/constants/routes';
import { CATALOG_IMPORT_COLUMNS, catalogImportBodySchema } from '@/contract';
import type { CatalogImportSummary } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';
import { formatCount } from '@/utils/text';

import {
  useCheckCatalogImportMutation,
  useRunCatalogImportMutation,
} from '../api';
import { adminCopy } from '../copy';

const copy = adminCopy.catalogImport;
const csvSchema = catalogImportBodySchema.shape.csv;

/**
 * DRAP's file: pick it, have the server check it, and load it only after a
 * check of this very file and choice. Changing either asks for a new check.
 */
export function useCatalogImport() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [csv, setCsv] = useState('');
  const [discontinueMissing, setDiscontinueMissing] = useState(false);
  const [summary, setSummary] = useState<CatalogImportSummary | null>(null);
  const [error, setError] = useState<string>();
  const [checkImport, checking] = useCheckCatalogImportMutation();
  const [runImport, running] = useRunCatalogImportMutation();

  const changes = summary
    ? summary.inserted + summary.updated + summary.discontinued
    : 0;
  const body = { csv, discontinueMissing };
  const fail = (caught: unknown) => setError(messageFor(toApiError(caught)));

  return {
    back: () => navigate(Routes.platformCatalog),
    columns: copy.columns(CATALOG_IMPORT_COLUMNS),
    inputRef,
    pick: () => inputRef.current?.click(),
    pickLabel: fileName ? copy.chooseAnother : copy.choose,
    fileName,
    onFile: async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      const text = await file.text();
      setFileName(file.name);
      setSummary(null);
      if (!csvSchema.safeParse(text).success) {
        setCsv('');
        setError(copy.tooLarge);
        return;
      }
      setCsv(text);
      setError(undefined);
    },
    discontinueMissing,
    setDiscontinueMissing: (next: boolean) => {
      setDiscontinueMissing(next);
      setSummary(null);
    },
    canCheck: csv.length > 0,
    check: async () => {
      setError(undefined);
      try {
        setSummary(await checkImport(body).unwrap());
      } catch (caught) {
        fail(caught);
      }
    },
    isChecking: checking.isLoading,
    error,
    countsLine: summary
      ? copy.counts({
          inserted: formatCount(summary.inserted),
          updated: formatCount(summary.updated),
          skipped: formatCount(summary.skipped.length),
          discontinued: formatCount(summary.discontinued),
        })
      : null,
    warning:
      summary && summary.discontinued > 0
        ? copy.willDiscontinue(formatCount(summary.discontinued))
        : null,
    blocker: summary && changes === 0 ? copy.nothingToLoad : null,
    canLoad: changes > 0,
    load: async () => {
      setError(undefined);
      try {
        await runImport(body).unwrap();
        navigate(Routes.platformCatalog);
      } catch (caught) {
        fail(caught);
      }
    },
    isLoading: running.isLoading,
    skippedLines: (summary?.skipped ?? []).map((row, index) => ({
      key: `${index}-${row.line}`,
      line: row.line,
      registrationNo: row.registrationNo,
      reason: row.reason,
    })),
  };
}
