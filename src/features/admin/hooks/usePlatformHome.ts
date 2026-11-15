import { Action } from '@/constants/roles';
import { Routes } from '@/constants/routes';
import { useCan } from '@/hooks/useCan';

/** Where `/platform` goes: the first page this person's role has. */
export function usePlatformHome() {
  const canReview = useCan(Action['submission.review']);
  const canSeeCompanies = useCan(Action['company.read']);
  const canSeeAnnouncements = useCan(Action['announcement.read']);
  const start = canReview
    ? Routes.platformReview
    : canSeeCompanies
      ? Routes.platformCompanies
      : canSeeAnnouncements
        ? Routes.platformAnnouncements
        : null;
  return { start };
}
