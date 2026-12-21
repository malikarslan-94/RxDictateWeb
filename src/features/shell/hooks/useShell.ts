import { useState } from 'react';
import { useMatch, useNavigate } from 'react-router';

import { commonCopy } from '@/constants/copy';
import { Hotkeys } from '@/constants/keys';
import { Action, Role } from '@/constants/roles';
import { Routes } from '@/constants/routes';
import { useLocationSwitcher } from '@/features/clinic';
import { useNewReportsCount } from '@/features/reports';
import {
  countByStatus,
  toQueue,
  useListTodayVisitsQuery,
} from '@/features/visits';
import { useCan } from '@/hooks/useCan';
import { useHotkey } from '@/hooks/useHotkey';
import { selectIsLiveInterrupted } from '@/lib/realtime';
import {
  selectActiveMembership,
  selectActiveRole,
  selectUser,
} from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

import {
  ASSISTANT_NAV,
  ASSISTANT_SOON,
  DOCTOR_NAV,
  DOCTOR_SOON,
  MANAGER_NAV,
  MANAGER_SOON,
} from '../constants';
import type { NavEntry } from '../constants';
import { shellCopy } from '../copy';
import { toNavSections } from '../utils';
import { useMenuLayout } from './useMenuLayout';

type ShellDialog = 'picker' | 'addPatient' | 'logout';

/**
 * The frame around every signed-in page: the menu for this role, where
 * they're working, and the actions that sit in it. The consult page has
 * its own queue and Settings its own menu, so the menu folds to icons there,
 * as it does wherever the window has no room for it (`useMenuLayout`).
 */
export function useShell() {
  const navigate = useNavigate();
  const role = useAppSelector(selectActiveRole);
  const user = useAppSelector(selectUser);
  const membership = useAppSelector(selectActiveMembership);
  const isLiveInterrupted = useAppSelector(selectIsLiveInterrupted);
  const isDoctor = role === Role.doctor;
  const isManager = role === Role.medicineManager;
  const canManageLocations = useCan(Action['location.update']);
  const canPrescribe = useCan(Action['prescription.create']);
  const canAddPatient = useCan(Action['patient.create']);
  // A medicine manager's work is the whole clinic's, not one place's.
  const worksAtLocation = useCan(Action['visit.read']);
  const canReviewReports = useCan(Action['report.review']);
  const switcher = useLocationSwitcher({ canManage: canManageLocations });
  const badges: Partial<Record<NavEntry['key'], number>> = {
    reports: useNewReportsCount(canReviewReports),
  };
  const visits = useListTodayVisitsQuery(undefined, {
    skip: !worksAtLocation,
  });
  const counts: Partial<Record<NavEntry['key'], number>> = {
    today: countByStatus(toQueue(visits.data ?? [])).waiting,
  };
  const nav = isDoctor ? DOCTOR_NAV : isManager ? MANAGER_NAV : ASSISTANT_NAV;
  const [dialog, setDialog] = useState<ShellDialog | null>(null);
  const isConsulting = useMatch(Routes.consult) !== null;
  const isInSettings = useMatch(`${Routes.settings}/*`) !== null;
  const layout = useMenuLayout();
  // Whatever is picked in the phone's menu, the menu makes way for it.
  const show = (next: ShellDialog) => {
    layout.closeMenu();
    setDialog(next);
  };
  const go = (path: string) => {
    layout.closeMenu();
    navigate(path);
  };

  // Ctrl K starts a prescription from anywhere.
  useHotkey(Hotkeys.search, () => setDialog('picker'), canPrescribe);

  return {
    canManageLocations,
    canPrescribe,
    canAddPatient,
    worksAtLocation,
    isCompact: isConsulting || isInSettings || layout.isNarrow,
    isPhone: layout.isPhone,
    isMenuOpen: layout.isMenuOpen,
    openMenu: layout.openMenu,
    closeMenu: layout.closeMenu,
    isLiveInterrupted,
    clinicName: membership?.practiceName ?? '',
    userName: user?.name ?? '',
    roleLabel: role ? commonCopy.roles[role] : '',
    /** The menu, cut into its headed runs: Clinic, then Set up. */
    navSections: toNavSections(nav),
    soon: isDoctor ? DOCTOR_SOON : isManager ? MANAGER_SOON : ASSISTANT_SOON,
    /** A count beside a menu line: patients with reports to see. */
    badges,
    /** A quiet number beside a menu line: patients waiting today. */
    counts,
    switcher,
    // Whoever manages locations opens it even with one, for "Manage locations".
    canOpenSwitcher: switcher.canSwitch || canManageLocations,
    manageLocations: () => {
      switcher.close();
      go(Routes.settingsLocations);
    },
    /** The doctor's "New prescription": pick the patient first. */
    startPrescription: () => show('picker'),
    /** The assistant's "Add patient": the form, over whatever page this is. */
    addPatient: () => show('addPatient'),
    /** Their own page: the doctor's profile and signature, or My account. */
    openProfile: () => go(isDoctor ? Routes.settingsProfile : Routes.account),
    profileLabel: isDoctor ? shellCopy.yourProfile : shellCopy.yourAccount,
    isPicking: dialog === 'picker',
    isAddingPatient: dialog === 'addPatient',
    isLoggingOut: dialog === 'logout',
    askLogout: () => show('logout'),
    closeDialog: () => setDialog(null),
  };
}

export type Shell = ReturnType<typeof useShell>;
