import { Outlet } from 'react-router';

import { LogoutDialog } from '@/features/auth';
import { AddPatientDialog, PatientPickerDialog } from '@/features/patients';
import { IconButton } from '@/ui';

import { shellCopy } from '../copy';
import { useShell } from '../hooks/useShell';
import { LiveNotice } from './LiveNotice';
import { MenuDrawer } from './MenuDrawer';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

/**
 * Every signed-in page: the menu on the left, the page beside it. On a
 * phone the menu waits behind a bar across the top.
 */
export function AppShell() {
  const shell = useShell();
  const action = shell.canPrescribe
    ? { label: shellCopy.nav.newPrescription, onClick: shell.startPrescription }
    : shell.canAddPatient
      ? { label: shellCopy.addPatient, onClick: shell.addPatient }
      : null;
  return (
    // Only the page scrolls; the window never does, so the menu stays put.
    <div className="relative flex h-dvh overflow-hidden bg-bg">
      {shell.isPhone ? null : <Sidebar shell={shell} />}
      <div className="flex min-w-0 flex-1 flex-col">
        {shell.isPhone ? (
          <TopBar name={shell.clinicName} onOpenMenu={shell.openMenu}>
            {action ? (
              <IconButton
                icon="plus"
                label={action.label}
                onClick={action.onClick}
              />
            ) : null}
          </TopBar>
        ) : null}
        {shell.isLiveInterrupted ? <LiveNotice /> : null}
        {/* Positioned, so nothing absolutely placed inside can stretch the window. */}
        <main className="relative min-h-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      {shell.isMenuOpen ? (
        <MenuDrawer onClose={shell.closeMenu}>
          <Sidebar shell={shell} drawer />
        </MenuDrawer>
      ) : null}
      {shell.isPicking ? (
        <PatientPickerDialog onClose={shell.closeDialog} />
      ) : null}
      {shell.isAddingPatient ? (
        <AddPatientDialog onClose={shell.closeDialog} />
      ) : null}
      {shell.isLoggingOut ? <LogoutDialog onClose={shell.closeDialog} /> : null}
    </div>
  );
}
