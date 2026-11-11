import { useState } from 'react';

import { commonCopy } from '@/constants/copy';
import { OrganisationType } from '@/constants/roles';
import { selectActiveMembership, selectUser } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

import { COMPANY_NAV, PLATFORM_NAV } from '../constants';

/**
 * The frame around RxDictate's console and a company's area: the
 * organisation's menu, each line shown to whoever holds its action.
 */
export function useOrgShell() {
  const user = useAppSelector(selectUser);
  const membership = useAppSelector(selectActiveMembership);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const can = membership?.can ?? [];
  const menu =
    membership?.organisationType === OrganisationType.company
      ? COMPANY_NAV
      : PLATFORM_NAV;

  return {
    organisationName: membership?.practiceName ?? '',
    userName: user?.name ?? '',
    roleLabel: membership ? commonCopy.roles[membership.role] : '',
    nav: menu.filter((entry) => can.includes(entry.action)),
    isLoggingOut,
    askLogout: () => setIsLoggingOut(true),
    closeLogout: () => setIsLoggingOut(false),
  };
}
