import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

import {
  CLINIC_CSV_COLUMNS,
  CLINIC_CSV_MAX_ROWS,
  clinicCsvBodySchema,
} from '@/contract';
import type {
  ClinicCsvCheckView,
  ClinicCsvLoadView,
  ClinicCsvRow,
} from '@/contract';
import { messageFor, toApiError } from '@/lib/api';
import { formatCount } from '@/utils/text';

import { useCheckClinicCsvMutation, useLoadClinicCsvMutation } from '../api';
import { medicinesCopy } from '../copy';
import type { SkippedMedicine } from '../types';

const copy = medicinesCopy.upload;
const csvSchema = clinicCsvBodySchema.shape.csv;

const toSkipped = (row: ClinicCsvRow): SkippedMedicine => ({
  line: row.line,
  medicine: row.brand || copy.noName,
  problems: row.problems,
});

/**
 * A CSV of the clinic's medicines: pick it, have the server check every row,
 * then add the good ones. A row with a problem is skipped and says why, and
 * never holds up the rest. Choosing a new file starts again.
 */
export function useMedicinesUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [csv, setCsv] = useState('');
  const [checked, setChecked] = useState<ClinicCsvCheckView | null>(null);
  const [loaded, setLoaded] = useState<ClinicCsvLoadView | null>(null);
  const [error, setError] = useState<string>();
  const [checkCsv, checking] = useCheckClinicCsvMutation();
  const [loadCsv, loading] = useLoadClinicCsvMutation();

  const counts = checked?.counts ?? null;
  const toAdd = counts ? counts.new + counts.reuse : 0;
  const skipped =
    loaded?.skipped ??
    (checked?.rows ?? []).filter((row) => row.problems.length > 0);
  const fail = (caught: unknown) => setError(messageFor(toApiError(caught)));

  const countsLine = () => {
    if (loaded) {
      return copy.done({
        added: formatCount(loaded.added),
        onList: formatCount(loaded.alreadyOnList),
        skipped: formatCount(loaded.skipped.length),
      });
    }
    return counts
      ? copy.counts({
          new: formatCount(counts.new),
          reuse: formatCount(counts.reuse),
          onList: formatCount(counts.onList),
          skipped: formatCount(counts.skipped),
        })
      : null;
  };

  return {
    columns: copy.columns(CLINIC_CSV_COLUMNS, formatCount(CLINIC_CSV_MAX_ROWS)),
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
      setChecked(null);
      setLoaded(null);
      if (!csvSchema.safeParse(text).success) {
        setCsv('');
        setError(text.trim() ? copy.tooLarge : copy.emptyFile);
        return;
      }
      setCsv(text);
      setError(undefined);
    },
    canCheck: csv.length > 0 && checked === null,
    check: async () => {
      setError(undefined);
      try {
        setChecked(await checkCsv(csv).unwrap());
      } catch (caught) {
        fail(caught);
      }
    },
    isChecking: checking.isLoading,
    error,
    countsLine: countsLine(),
    nothingToAdd: counts && !loaded && toAdd === 0 ? copy.nothingToAdd : null,
    canAdd: !loaded && toAdd > 0,
    addLabel: copy.add(toAdd),
    add: async () => {
      setError(undefined);
      try {
        setLoaded(await loadCsv(csv).unwrap());
      } catch (caught) {
        fail(caught);
      }
    },
    isAdding: loading.isLoading,
    closeLabel: loaded ? copy.close : copy.cancel,
    skippedTitle: loaded ? copy.wereSkipped : copy.willSkip,
    skipped: skipped.map(toSkipped),
  };
}
