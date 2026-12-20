import { Navigate, Outlet, createBrowserRouter } from 'react-router';

import { Role } from '@/constants/roles';
import {
  CatalogImportScreen,
  CatalogScreen,
  CompaniesScreen,
  CompanyScreen,
  PlatformHomeScreen,
  PlatformTeamScreen,
} from '@/features/admin';
import {
  AnnouncementEditorScreen,
  AnnouncementsScreen,
} from '@/features/announcements';
import { PatientBookingScreen, ScheduleScreen } from '@/features/appointments';
import { Routes } from '@/constants/routes';
import {
  CompanyAnnouncementsScreen,
  CompanyGate,
  CompanySubmissionScreen,
  CompanySubmissionsScreen,
  CompanyTeamScreen,
  SendAnnouncementScreen,
  ProductsScreen,
  UploadProductsScreen,
} from '@/features/company';
import {
  NoClinicScreen,
  SessionGate,
  SignInScreen,
  VerifyCodeScreen,
} from '@/features/auth';
import { LockGate } from '@/features/lock';
import {
  AboutYouScreen,
  AssistantStepScreen,
  LocationStepScreen,
} from '@/features/onboarding';
import { ClinicMedicinesScreen } from '@/features/medicines';
import { PatientsScreen } from '@/features/patients';
import { InviteScreen } from '@/features/portal';
import {
  ConsultScreen,
  PatientHistoryScreen,
  PrescriptionLogScreen,
  TemplateEditorScreen,
} from '@/features/prescription';
import { PrintPreviewScreen, PrintQueueScreen } from '@/features/printing';
import { ReceptionScreen } from '@/features/reception';
import {
  PatientReportsScreen,
  ReportsInboxScreen,
  UploadReportScreen,
} from '@/features/reports';
import {
  AccountScreen,
  LocationsSettingsScreen,
  MedicinesSettingsScreen,
  PatientAccessSettingsScreen,
  UpdatesSettingsScreen,
  PrintingSettingsScreen,
  ProfileSettingsScreen,
  SecuritySettingsScreen,
  TeamSettingsScreen,
  VoiceSettingsScreen,
} from '@/features/settings';
import { AppShell, ComingSoonScreen, OrgShell } from '@/features/shell';
import { ReviewItemScreen, ReviewQueueScreen } from '@/features/submissions';
import { TemplatesScreen } from '@/features/templates';
import { TodayScreen } from '@/features/today';
import { RxCheckScreen } from '@/features/verification';
import { AppArea } from '@/lib/session';

import { AreaGuard, HomeRedirect, RoleGuard } from './guards';

/**
 * Every page and who may see it. Anyone: checking a printout's QR, or an
 * invite. Signed
 * out: sign in. A doctor setting up:
 * the three steps. Signed in: the shell, behind the lock, with each role's
 * pages. Anything else goes to where the person starts.
 */
export const router = createBrowserRouter([
  // Public: whoever scans a printout's QR has no account here.
  { path: Routes.rxCheck, element: <RxCheckScreen /> },
  // Public: whoever gets an invite's SMS may not have an account yet.
  { path: Routes.invite, element: <InviteScreen /> },
  {
    element: <SessionGate />,
    children: [
      {
        element: <AreaGuard area={AppArea.Auth} />,
        children: [
          { path: Routes.signIn, element: <SignInScreen /> },
          { path: Routes.verify, element: <VerifyCodeScreen /> },
          { path: Routes.noClinic, element: <NoClinicScreen /> },
        ],
      },
      {
        element: <AreaGuard area={AppArea.Platform} />,
        children: [
          {
            element: <OrgShell />,
            children: [
              { path: Routes.platform, element: <PlatformHomeScreen /> },
              { path: Routes.platformReview, element: <ReviewQueueScreen /> },
              {
                path: Routes.platformSubmission,
                element: <ReviewItemScreen />,
              },
              {
                path: Routes.platformCompanies,
                element: <CompaniesScreen />,
              },
              { path: Routes.platformCompany, element: <CompanyScreen /> },
              { path: Routes.platformCatalog, element: <CatalogScreen /> },
              {
                path: Routes.platformCatalogImport,
                element: <CatalogImportScreen />,
              },
              { path: Routes.platformTeam, element: <PlatformTeamScreen /> },
              {
                path: Routes.platformAnnouncements,
                element: <AnnouncementsScreen />,
              },
              {
                path: Routes.platformAnnouncementNew,
                element: <AnnouncementEditorScreen />,
              },
              {
                path: Routes.platformAnnouncement,
                element: <AnnouncementEditorScreen />,
              },
            ],
          },
        ],
      },
      {
        element: <AreaGuard area={AppArea.Company} />,
        children: [
          {
            element: <OrgShell />,
            children: [
              {
                element: <CompanyGate />,
                children: [
                  {
                    path: Routes.company,
                    element: <Navigate to={Routes.companyProducts} replace />,
                  },
                  { path: Routes.companyProducts, element: <ProductsScreen /> },
                  {
                    path: Routes.companyUpload,
                    element: <UploadProductsScreen />,
                  },
                  {
                    path: Routes.companySubmissions,
                    element: <CompanySubmissionsScreen />,
                  },
                  {
                    path: Routes.companySubmission,
                    element: <CompanySubmissionScreen />,
                  },
                  {
                    path: Routes.companyAnnouncementCorrect,
                    element: <SendAnnouncementScreen />,
                  },
                  {
                    path: Routes.companyAnnouncements,
                    element: <CompanyAnnouncementsScreen />,
                  },
                  {
                    path: Routes.companyAnnouncementNew,
                    element: <SendAnnouncementScreen />,
                  },
                  { path: Routes.companyTeam, element: <CompanyTeamScreen /> },
                ],
              },
            ],
          },
        ],
      },
      {
        element: <AreaGuard area={AppArea.Onboarding} />,
        children: [
          {
            path: Routes.setup,
            element: <Navigate to={Routes.setupAboutYou} replace />,
          },
          { path: Routes.setupAboutYou, element: <AboutYouScreen /> },
          { path: Routes.setupLocation, element: <LocationStepScreen /> },
          { path: Routes.setupAssistant, element: <AssistantStepScreen /> },
        ],
      },
      {
        element: <AreaGuard area={AppArea.App} />,
        children: [
          {
            element: (
              <LockGate>
                <Outlet />
              </LockGate>
            ),
            children: [
              {
                element: <AppShell />,
                children: [
                  {
                    element: <RoleGuard roles={[Role.doctor]} />,
                    children: [
                      { path: Routes.today, element: <TodayScreen /> },
                      { path: Routes.consult, element: <ConsultScreen /> },
                      {
                        path: Routes.prescriptions,
                        element: <PrescriptionLogScreen />,
                      },
                      { path: Routes.reports, element: <ReportsInboxScreen /> },
                      {
                        path: Routes.templates,
                        element: <TemplatesScreen />,
                        children: [
                          {
                            path: Routes.templateNew,
                            element: <TemplateEditorScreen />,
                          },
                          {
                            path: Routes.templateEdit,
                            element: <TemplateEditorScreen />,
                          },
                        ],
                      },
                      {
                        path: Routes.settings,
                        element: (
                          <Navigate to={Routes.settingsProfile} replace />
                        ),
                      },
                      {
                        path: Routes.settingsProfile,
                        element: <ProfileSettingsScreen />,
                      },
                      {
                        path: Routes.settingsLocations,
                        element: <LocationsSettingsScreen />,
                      },
                      {
                        path: Routes.settingsTeam,
                        element: <TeamSettingsScreen />,
                      },
                      {
                        path: Routes.settingsVoice,
                        element: <VoiceSettingsScreen />,
                      },
                      {
                        path: Routes.settingsSecurity,
                        element: <SecuritySettingsScreen />,
                      },
                      {
                        path: Routes.settingsPrinting,
                        element: <PrintingSettingsScreen />,
                      },
                      {
                        path: Routes.settingsMedicines,
                        element: <MedicinesSettingsScreen />,
                      },
                      {
                        path: Routes.settingsPatientAccess,
                        element: <PatientAccessSettingsScreen />,
                      },
                      {
                        path: Routes.settingsUpdates,
                        element: <UpdatesSettingsScreen />,
                      },
                    ],
                  },
                  {
                    element: <RoleGuard roles={[Role.pa]} />,
                    children: [
                      { path: Routes.reception, element: <ReceptionScreen /> },
                      { path: Routes.schedule, element: <ScheduleScreen /> },
                      {
                        path: Routes.printQueue,
                        element: <PrintQueueScreen />,
                      },
                    ],
                  },
                  {
                    element: <RoleGuard roles={[Role.medicineManager]} />,
                    children: [
                      {
                        path: Routes.medicines,
                        element: <ClinicMedicinesScreen />,
                      },
                    ],
                  },
                  {
                    element: (
                      <RoleGuard roles={[Role.pa, Role.medicineManager]} />
                    ),
                    children: [
                      { path: Routes.account, element: <AccountScreen /> },
                    ],
                  },
                  // Doctor and assistant; each sees only their own actions.
                  {
                    element: <RoleGuard roles={[Role.doctor, Role.pa]} />,
                    children: [
                      {
                        path: Routes.patients,
                        element: <PatientsScreen />,
                        children: [
                          {
                            element: <RoleGuard roles={[Role.doctor]} />,
                            children: [
                              {
                                path: Routes.patientHistory,
                                element: <PatientHistoryScreen />,
                              },
                            ],
                          },
                          {
                            path: Routes.patientReports,
                            element: <PatientReportsScreen />,
                          },
                          {
                            path: Routes.patientReportUpload,
                            element: (
                              <PatientReportsScreen startWith="upload" />
                            ),
                          },
                          {
                            path: Routes.patientBooking,
                            element: <PatientBookingScreen />,
                          },
                        ],
                      },
                      { path: Routes.print, element: <PrintPreviewScreen /> },
                      {
                        path: Routes.reportUpload,
                        element: <UploadReportScreen />,
                      },
                    ],
                  },
                  { path: Routes.comingSoon, element: <ComingSoonScreen /> },
                ],
              },
            ],
          },
        ],
      },
      { path: '*', element: <HomeRedirect /> },
    ],
  },
]);
