import { useNavigate } from 'react-router';

import { companySubmissionPath } from '@/constants/routes';
import { useSubmissionList } from '@/features/submissions';
import type { SubmissionRow } from '@/features/submissions';

/** What this company has sent, open ones first. */
export function useCompanySubmissions() {
  const navigate = useNavigate();
  return {
    list: useSubmissionList(),
    open: (row: SubmissionRow) => navigate(companySubmissionPath(row.id)),
  };
}
