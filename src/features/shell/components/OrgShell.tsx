import { Outlet } from 'react-router';

import { LogoutDialog } from '@/features/auth';

import { useOrgShell } from '../hooks/useOrgShell';
import { MenuDrawer } from './MenuDrawer';
import { OrgSidebar } from './OrgSidebar';
import { TopBar } from './TopBar';

/**
 * RxDictate's console and a company's area: the menu on the left, the page
 * beside it. On a phone the menu waits behind a bar across the top.
 */
export function OrgShell() {
  const shell = useOrgShell();

  return (
    // Only the page scrolls; the window never does, so the menu stays put.
    <div className="relative flex h-dvh overflow-hidden bg-bg">
      {shell.isPhone ? null : <OrgSidebar shell={shell} />}
      <div className="flex min-w-0 flex-1 flex-col">
        {shell.isPhone ? (
          <TopBar name={shell.organisationName} onOpenMenu={shell.openMenu} />
        ) : null}
        {/* Positioned, so nothing absolutely placed inside can stretch the window. */}
        <main className="relative min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      {shell.isMenuOpen ? (
        <MenuDrawer onClose={shell.closeMenu}>
          <OrgSidebar shell={shell} drawer />
        </MenuDrawer>
      ) : null}
      {shell.isLoggingOut ? <LogoutDialog onClose={shell.closeLogout} /> : null}
    </div>
  );
}
