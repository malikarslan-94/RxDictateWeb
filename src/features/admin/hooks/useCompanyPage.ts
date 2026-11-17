import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { skipToken } from '@reduxjs/toolkit/query';

import { Action, OrganisationStatus } from '@/constants/roles';
import {
  Routes,
  filteredQueuePath,
  sponsorAnnouncementsPath,
} from '@/constants/routes';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';
import { formatPrintDate } from '@/utils/date';
import { formatE164 } from '@/utils/phone';

import {
  useGetCompanyQuery,
  useReactivateCompanyMutation,
  useSuspendCompanyMutation,
} from '../api';
import { adminCopy } from '../copy';
import { allowanceRows, placeOf } from '../utils';

const copy = adminCopy.company;

type CompanyDialog = 'edit' | 'suspend' | 'allowance';

/**
 * One company: its details, editing them, its announcement allowance, and
 * suspending or reactivating it.
 */
export function useCompanyPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const company = useGetCompanyQuery(id ?? skipToken);
  const canUpdate = useCan(Action['company.update']);
  const canSuspend = useCan(Action['company.suspend']);
  const canReview = useCan(Action['submission.review']);
  const canSeeAnnouncements = useCan(Action['announcement.read']);
  const [suspend, suspending] = useSuspendCompanyMutation();
  const [reactivate, reactivating] = useReactivateCompanyMutation();
  const [dialog, setDialog] = useState<CompanyDialog | null>(null);

  const view = company.data ?? null;
  const isSuspended = view?.status === OrganisationStatus.suspended;

  return {
    company: view,
    isLoading: company.isLoading,
    error: company.error ? messageFor(toApiError(company.error)) : undefined,
    retry: company.refetch,
    status: view ? copy.status[view.status] : '',
    isSuspended,
    suspendedLine: view?.suspendedAt
      ? copy.suspendedOn(formatPrintDate(view.suspendedAt))
      : null,
    details: view
      ? [
          { label: copy.fields.secpRegNo, value: view.secpRegNo },
          { label: copy.fields.drapLicenceNo, value: view.drapLicenceNo },
          { label: copy.fields.address, value: view.address },
          { label: copy.fields.place, value: placeOf(view) },
          {
            label: copy.fields.contactPhone,
            value: view.contactPhone ? formatE164(view.contactPhone) : '',
          },
          { label: copy.fields.added, value: formatPrintDate(view.createdAt) },
        ].filter((row) => row.value)
      : [],
    back: () => navigate(Routes.platformCompanies),
    canSeeSubmissions: canReview,
    openSubmissions: () =>
      view &&
      navigate(
        filteredQueuePath(Routes.platformReview, { organisationId: view.id }),
      ),
    allowance: view ? allowanceRows(view.announcementAllowance) : [],
    openAllowance: () => setDialog('allowance'),
    openAnnouncements:
      view && canSeeAnnouncements
        ? () => navigate(sponsorAnnouncementsPath(view.id))
        : null,
    canUpdate,
    canSuspend,
    dialog,
    openEdit: () => setDialog('edit'),
    askSuspend: () => setDialog('suspend'),
    closeDialog: () => setDialog(null),
    suspend: async () => {
      if (!view) return;
      const result = await suspend(view.id);
      if (!result.error) setDialog(null);
    },
    reactivate: () => view && reactivate(view.id),
    isSuspending: suspending.isLoading,
    isReactivating: reactivating.isLoading,
  };
}

export type CompanyPage = ReturnType<typeof useCompanyPage>;
