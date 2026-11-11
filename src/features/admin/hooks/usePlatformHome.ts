import { Action } from '@/constants/roles';
import { Routes } from '@/constants/routes';
import { useCan } from '@/hooks/useCan';

/** Where `/platform` goes: the first page this person's role has. */
export function usePlatformHome() {
  const canReview = useCan(Action['submission.review']);
  const canSeeCompanies = useCan(Action['company.read']);
  return {
    start: canReview
      ? Routes.platformReview
      : canSeeCompanies
        ? Routes.platformCompanies
        : null,
  };
}
