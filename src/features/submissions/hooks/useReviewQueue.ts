import { useNavigate } from 'react-router';

import { reviewPath } from '@/constants/routes';

import type { SubmissionRow } from '../types';
import { useSubmissionList } from './useSubmissionList';

/** The reviewer's queue: every organisation's submissions, open ones first. */
export function useReviewQueue() {
  const navigate = useNavigate();
  return {
    list: useSubmissionList(),
    open: (row: SubmissionRow) => navigate(reviewPath(row.id)),
  };
}
