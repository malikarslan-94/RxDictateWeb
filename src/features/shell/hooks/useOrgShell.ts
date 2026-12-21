import { useState } from 'react';

import { commonCopy } from '@/constants/copy';
import { OrganisationType } from '@/constants/roles';
import { selectActiveMembership, selectUser } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

import { COMPANY_NAV, PLATFORM_NAV } from '../constants';
import { useMenuLayout } from './useMenuLayout';

/**
 * The frame around RxDictate's console and a company's area: the
 * organisation's menu, each line shown to whoever holds its action. It folds
 * and moves with the window's width the same way (`useMenuLayout`).
 */
export function useOrgShell() {
  const user = useAppSelector(selectUser);
  const membership = useAppSelector(selectActiveMembership);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const layout = useMenuLayout();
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
    isCompact: layout.isNarrow,
    isPhone: layout.isPhone,
    isMenuOpen: layout.isMenuOpen,
    openMenu: layout.openMenu,
    closeMenu: layout.closeMenu,
    isLoggingOut,
    askLogout: () => {
      layout.closeMenu();
      setIsLoggingOut(true);
    },
    closeLogout: () => setIsLoggingOut(false),
  };
}

export type OrgShell = ReturnType<typeof useOrgShell>;
