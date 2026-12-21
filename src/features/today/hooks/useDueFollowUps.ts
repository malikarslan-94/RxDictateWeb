import { Action } from '@/constants/roles';
import { useListFollowUpsQuery } from '@/features/appointments';
import { useCan } from '@/hooks/useCan';
import { toDateString } from '@/utils/date';
import { patientDetails } from '@/utils/patient';

import { FOLLOW_UPS_LIMIT } from '../constants';
import type { DueFollowUp } from '../types';

/**
 * Follow-ups due today or already late that nobody has booked yet, late
 * ones first. Empty for anyone who can't see appointments.
 */
export function useDueFollowUps(now: Date) {
  const canRead = useCan(Action['appointment.read']);
  const followUps = useListFollowUpsQuery(undefined, { skip: !canRead });
  const today = toDateString(now);

  const due = (followUps.data ?? [])
    .filter((item) => item.patient && item.dueDate <= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const items: DueFollowUp[] = due.slice(0, FOLLOW_UPS_LIMIT).map((item) => ({
    id: item.prescriptionId,
    name: item.patient?.name ?? '',
    line: [patientDetails(item.patient), item.note].filter(Boolean).join(' · '),
    isOverdue: item.isOverdue,
  }));

  return { items, total: due.length, isShown: canRead };
}
