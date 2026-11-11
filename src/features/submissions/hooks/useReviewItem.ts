import { useNavigate, useParams } from 'react-router';

import { Routes } from '@/constants/routes';

import { useSubmission } from './useSubmission';

/** One submission, opened from the queue. */
export function useReviewItem() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  return {
    submission: useSubmission(id),
    back: () => navigate(Routes.platformReview),
  };
}
