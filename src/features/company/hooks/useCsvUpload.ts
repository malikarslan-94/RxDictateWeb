import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate } from 'react-router';

import { Routes, filteredQueuePath } from '@/constants/routes';
import { companyCsvBodySchema } from '@/contract';
import type { CsvCheckView } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { useCheckCsvMutation, useSendCsvMutation } from '../api';
import { companyCopy } from '../copy';

const copy = companyCopy.upload;

/**
 * A CSV of products: pick it, have the server check every row, and send them
 * only when no row has a problem. Each row becomes its own submission.
 */
export function useCsvUpload() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [csv, setCsv] = useState('');
  const [result, setResult] = useState<CsvCheckView | null>(null);
  const [error, setError] = useState<string>();
  const [checkCsv, checking] = useCheckCsvMutation();
  const [sendCsv, sending] = useSendCsvMutation();

  const counts = result?.counts ?? null;
  const toSend = counts ? counts.new + counts.update + counts.claim : 0;

  return {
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
      setResult(null);
      if (!companyCsvBodySchema.safeParse({ csv: text }).success) {
        setCsv('');
        setError(copy.tooLarge);
        return;
      }
      setCsv(text);
      setError(undefined);
    },
    canCheck: csv.length > 0,
    check: async () => {
      setError(undefined);
      try {
        setResult(await checkCsv(csv).unwrap());
      } catch (caught) {
        setError(messageFor(toApiError(caught)));
      }
    },
    isChecking: checking.isLoading,
    error,
    rows: (result?.rows ?? []).map((row) => ({
      key: `${row.line}-${row.registrationNo}`,
      line: row.line,
      registrationNo: row.registrationNo,
      brand: row.brand,
      outcome: row.outcome ? copy.outcomes[row.outcome] : '',
      problems: row.problems.join(' '),
      hasProblems: row.problems.length > 0,
    })),
    summary: counts ? copy.counts(counts) : null,
    blocker: !counts
      ? null
      : counts.problems > 0
        ? copy.fixFirst
        : toSend === 0
          ? copy.nothingToSend
          : null,
    canSend: counts !== null && counts.problems === 0 && toSend > 0,
    send: async () => {
      const sent = await sendCsv(csv);
      if (sent.data) {
        navigate(
          filteredQueuePath(Routes.companySubmissions, {
            uploadId: sent.data.uploadId,
          }),
        );
      }
    },
    isSending: sending.isLoading,
  };
}
