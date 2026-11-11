import { OrganisationStatus } from '@/constants/roles';
import { selectActiveMembership } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

/** Whether RxDictate has suspended this company: then nothing here opens. */
export function useCompanyGate() {
  const membership = useAppSelector(selectActiveMembership);
  return {
    isSuspended:
      membership?.organisationStatus === OrganisationStatus.suspended,
  };
}
