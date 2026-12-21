import { LiveStatus, PageHeader, StatStrip, StateMessage } from '@/components';
import { AnnouncementBanner } from '@/features/announcements';
import { BookAppointmentDialog } from '@/features/appointments';
import { NotificationsBell, useInbox } from '@/features/notifications';
import { UploadReportDialog } from '@/features/reports';

import { AddPatientPanel } from '../components/AddPatientPanel';
import { ReceptionQueue } from '../components/ReceptionQueue';
import { receptionCopy } from '../copy';
import { useReception } from '../hooks/useReception';

/** The assistant's Today: the queue, and adding patients beside it. */
export function ReceptionScreen() {
  const reception = useReception();
  const inbox = useInbox();

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="home"
        meta={reception.meta}
        title={receptionCopy.title}
        actions={<NotificationsBell inbox={inbox} />}
      />
      <AnnouncementBanner />
      {/* Beside the queue on a laptop; over it in a narrower window, since
          adding patients is the desk's first job. */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <StatStrip items={reception.stats} />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div>
              <h2 className="text-section">{receptionCopy.queue.title}</h2>
              <p className="mt-1 text-meta text-ink-secondary">
                {reception.reorderHint}
              </p>
            </div>
            <LiveStatus
              label={reception.live.label}
              interrupted={reception.live.isInterrupted}
            />
          </div>
          {reception.rows.length > 0 ? (
            <ReceptionQueue rows={reception.rows} />
          ) : (
            <StateMessage
              isLoading={reception.isLoading}
              error={reception.error}
              onRetry={reception.retry}
              empty={receptionCopy.queue.empty}
            />
          )}
        </div>
        <aside className="order-first xl:order-none xl:w-96 xl:shrink-0">
          <AddPatientPanel />
        </aside>
      </div>
      {reception.action?.kind === 'upload' ? (
        <UploadReportDialog
          patientId={reception.action.patientId}
          onClose={reception.closeAction}
        />
      ) : null}
      {reception.action?.kind === 'book' ? (
        <BookAppointmentDialog
          preset={{ patientId: reception.action.patientId }}
          onClose={reception.closeAction}
        />
      ) : null}
    </div>
  );
}
