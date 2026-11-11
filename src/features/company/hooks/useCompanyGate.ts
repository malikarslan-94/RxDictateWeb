import { useState } from 'react';

import { OrganisationStatus } from '@/constants/roles';
import { clinicApi } from '@/features/clinic';
import { membershipsUpdated, selectActiveMembership } from '@/lib/session';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

/**
 * Whether RxDictate has suspended this company: then nothing here opens. The
 * live connection stops while it's suspended, so a reactivation shows when
 * someone checks again (or reloads).
 */
export function useCompanyGate() {
  const dispatch = useAppDispatch();
  const membership = useAppSelector(selectActiveMembership);
  const [isChecking, setIsChecking] = useState(false);

  const checkAgain = async () => {
    setIsChecking(true);
    const request = dispatch(
      clinicApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
    );
    try {
      const me = await request.unwrap();
      dispatch(membershipsUpdated(me.memberships));
    } catch {
      // The failed request has already said why in a toast.
    } finally {
      request.unsubscribe();
      setIsChecking(false);
    }
  };

  return {
    isSuspended:
      membership?.organisationStatus === OrganisationStatus.suspended,
    isChecking,
    checkAgain,
  };
}
