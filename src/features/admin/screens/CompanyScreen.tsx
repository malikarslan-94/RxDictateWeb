import { PageHeader, StateMessage } from '@/components';
import { Banner, Button, Card, Icon, StatusChip } from '@/ui';

import { AllowanceCard } from '../components/AllowanceCard';
import { AllowanceDialog } from '../components/AllowanceDialog';
import { CompanyFormDialog } from '../components/CompanyFormDialog';
import { SuspendCompanyDialog } from '../components/SuspendCompanyDialog';
import { adminCopy } from '../copy';
import { useCompanyPage } from '../hooks/useCompanyPage';

const copy = adminCopy.company;

/** One company: its details, its announcement allowance, and suspending or reactivating it. */
export function CompanyScreen() {
  const page = useCompanyPage();
  const company = page.company;

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="building"
        title={company?.name ?? ''}
        meta={page.status}
        actions={
          <Button
            label={copy.back}
            variant="secondary"
            icon={<Icon name="chevronLeft" className="size-4" />}
            onClick={page.back}
          />
        }
      />
      {company ? (
        <div className="flex max-w-3xl flex-col gap-5">
          {page.suspendedLine ? (
            <Banner tone="danger">{page.suspendedLine}</Banner>
          ) : null}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-section">{copy.details}</h2>
              <StatusChip
                label={page.status}
                tone={page.isSuspended ? 'overdue' : 'ready'}
              />
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {page.details.map((row) => (
                <div key={row.label}>
                  <dt className="text-meta text-ink-secondary">{row.label}</dt>
                  <dd className="text-body">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <AllowanceCard page={page} />
          <div className="flex flex-wrap justify-end gap-3">
            {page.canSeeSubmissions ? (
              <Button
                label={copy.submissions}
                variant="secondary"
                onClick={page.openSubmissions}
              />
            ) : null}
            {page.canUpdate ? (
              <Button
                label={copy.edit}
                variant="secondary"
                onClick={page.openEdit}
              />
            ) : null}
            {page.canSuspend && page.isSuspended ? (
              <Button
                label={copy.reactivate}
                loading={page.isReactivating}
                onClick={page.reactivate}
              />
            ) : null}
            {page.canSuspend && !page.isSuspended ? (
              <Button
                label={copy.suspend}
                variant="destructive"
                onClick={page.askSuspend}
              />
            ) : null}
          </div>
        </div>
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
        />
      )}
      {company && page.dialog === 'edit' ? (
        <CompanyFormDialog company={company} onClose={page.closeDialog} />
      ) : null}
      {company && page.dialog === 'allowance' ? (
        <AllowanceDialog company={company} onClose={page.closeDialog} />
      ) : null}
      {company && page.dialog === 'suspend' ? (
        <SuspendCompanyDialog
          name={company.name}
          isSuspending={page.isSuspending}
          onSuspend={page.suspend}
          onClose={page.closeDialog}
        />
      ) : null}
    </div>
  );
}
