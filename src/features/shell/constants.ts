import { Action } from '@/constants/roles';
import { Routes } from '@/constants/routes';
import type { IconName } from '@/ui';

import type { shellCopy } from './copy';

/** A heading over a run of menu lines: the day's work, then setting up. */
export const NavGroup = { Clinic: 'clinic', SetUp: 'setUp' } as const;
export type NavGroup = (typeof NavGroup)[keyof typeof NavGroup];

export type NavEntry = {
  key: keyof typeof shellCopy.nav;
  icon: IconName;
  path: string;
  /** Lines with a group show under its heading; a menu without groups has none. */
  group?: NavGroup;
};

export const DOCTOR_NAV: readonly NavEntry[] = [
  { key: 'today', icon: 'home', path: Routes.today, group: NavGroup.Clinic },
  {
    key: 'patients',
    icon: 'users',
    path: Routes.patients,
    group: NavGroup.Clinic,
  },
  {
    key: 'history',
    icon: 'history',
    path: Routes.prescriptions,
    group: NavGroup.Clinic,
  },
  {
    key: 'reports',
    icon: 'flask',
    path: Routes.reports,
    group: NavGroup.Clinic,
  },
  {
    key: 'templates',
    icon: 'template',
    path: Routes.templates,
    group: NavGroup.SetUp,
  },
  {
    key: 'settings',
    icon: 'settings',
    path: Routes.settings,
    group: NavGroup.SetUp,
  },
];

/** Shown under "Coming soon"; each opens the Coming soon page. */
export const DOCTOR_SOON: readonly NavEntry[] = [];

export const ASSISTANT_NAV: readonly NavEntry[] = [
  { key: 'today', icon: 'home', path: Routes.reception },
  { key: 'patients', icon: 'users', path: Routes.patients },
  { key: 'schedule', icon: 'calendar', path: Routes.schedule },
  { key: 'printQueue', icon: 'printer', path: Routes.printQueue },
  { key: 'uploadReports', icon: 'upload', path: Routes.reportUpload },
  { key: 'account', icon: 'user', path: Routes.account },
];

export const ASSISTANT_SOON: readonly NavEntry[] = [];

export const MANAGER_NAV: readonly NavEntry[] = [
  { key: 'medicines', icon: 'pill', path: Routes.medicines },
  { key: 'account', icon: 'user', path: Routes.account },
];

export const MANAGER_SOON: readonly NavEntry[] = [];

/** A line of a platform's or a company's menu, shown to whoever holds its action. */
export type OrgNavEntry = NavEntry & { action: Action };

export const PLATFORM_NAV: readonly OrgNavEntry[] = [
  {
    key: 'review',
    icon: 'clipboard',
    path: Routes.platformReview,
    action: Action['submission.review'],
  },
  {
    key: 'companies',
    icon: 'building',
    path: Routes.platformCompanies,
    action: Action['company.read'],
  },
  {
    key: 'medicines',
    icon: 'pill',
    path: Routes.platformCatalog,
    action: Action['drug.catalog.read'],
  },
  {
    key: 'announcements',
    icon: 'bell',
    path: Routes.platformAnnouncements,
    action: Action['announcement.read'],
  },
  {
    key: 'team',
    icon: 'users',
    path: Routes.platformTeam,
    action: Action['member.read'],
  },
];

export const COMPANY_NAV: readonly OrgNavEntry[] = [
  {
    key: 'products',
    icon: 'pill',
    path: Routes.companyProducts,
    action: Action['drug.submit'],
  },
  {
    key: 'upload',
    icon: 'upload',
    path: Routes.companyUpload,
    action: Action['drug.submit'],
  },
  {
    key: 'announcements',
    icon: 'bell',
    path: Routes.companyAnnouncements,
    action: Action['announcement.submit'],
  },
  {
    key: 'submissions',
    icon: 'clipboard',
    path: Routes.companySubmissions,
    action: Action['drug.submit'],
  },
  {
    key: 'team',
    icon: 'users',
    path: Routes.companyTeam,
    action: Action['member.read'],
  },
];
