import { useGetPatientQuery } from '@/features/patients';
import type { QueueEntry } from '@/features/visits';

import type { UpNext } from '../types';

/**
 * The next patient on the list, with their allergies, conditions and
 * whether the assistant took vitals: what to know before calling them in.
 */
export function useUpNext(
  next: QueueEntry | null,
  waited: string,
  start: () => void,
): UpNext | null {
  const patient = useGetPatientQuery(next?.patientId ?? '', { skip: !next });
  if (!next) return null;

  // Until their record arrives (or if it's an older one), show no chips.
  const record = patient.data?.id === next.patientId ? patient.data : null;
  return {
    token: next.token,
    name: next.name,
    details: [next.details, next.mrNo].filter(Boolean).join(' · '),
    reason: next.reason,
    waited,
    allergies: record?.allergies ?? [],
    noKnownAllergies: record?.noKnownAllergies ?? false,
    conditions: record?.conditions ?? [],
    hasVitals: next.hasVitals,
    start,
  };
}
