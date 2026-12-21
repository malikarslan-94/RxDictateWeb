import type { PatientView } from '@/contract';

import { useGetPatientRxSummaryQuery } from '../api';
import { patientsCopy } from '../copy';
import { lastDiagnosis, visitorTag } from '../utils';

/** A row's last diagnosis, its visit count, and whether they're new or a regular. */
export function usePatientRowSummary(patient: PatientView) {
  const summary = useGetPatientRxSummaryQuery(patient.id);
  const diagnosis = summary.data ? lastDiagnosis(summary.data) : '';

  return {
    isLoading: summary.isLoading,
    diagnosis: diagnosis || patientsCopy.list.noDiagnosis,
    hasDiagnosis: diagnosis !== '',
    /** Approved prescriptions here; null until it's known. */
    visits: summary.data ? summary.data.count : null,
    visitor: summary.data
      ? visitorTag(summary.data, patient.lastVisitDate)
      : null,
  };
}
