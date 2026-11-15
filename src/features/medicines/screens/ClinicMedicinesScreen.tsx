import { PageHeader } from '@/components';
import { AnnouncementBanner } from '@/features/announcements';
import { NotificationsBell, useInbox } from '@/features/notifications';

import { MedicineLists } from '../components/MedicineLists';
import { MedicineSourceCard } from '../components/MedicineSourceCard';
import { medicinesCopy as copy } from '../copy';

/**
 * The medicine manager's page, their home: the clinic's list and its
 * doctors' mode, with the bell and the banner every home has.
 */
export function ClinicMedicinesScreen() {
  const inbox = useInbox();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="pill"
        title={copy.title}
        meta={copy.meta}
        actions={<NotificationsBell inbox={inbox} />}
      />
      <AnnouncementBanner />
      <div className="flex max-w-4xl flex-col gap-5">
        <MedicineSourceCard />
        <MedicineLists />
      </div>
    </div>
  );
}
