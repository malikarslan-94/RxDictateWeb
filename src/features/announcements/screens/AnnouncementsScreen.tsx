import { PageHeader, Pager, StateMessage } from '@/components';
import { Button, Icon } from '@/ui';

import { AnnouncementFilters } from '../components/AnnouncementFilters';
import { AnnouncementsTable } from '../components/AnnouncementsTable';
import { ChooseDoctorDialog } from '../components/ChooseDoctorDialog';
import { ReachCard } from '../components/ReachCard';
import { announcementsCopy } from '../copy';
import { useAnnouncements } from '../hooks/useAnnouncements';

const copy = announcementsCopy.list;

/** The console's announcements, newest first, or who one sender's reached. */
export function AnnouncementsScreen() {
  const page = useAnnouncements();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="bell"
        title={copy.title}
        meta={copy.meta}
        actions={
          page.canCreate ? (
            <Button
              label={copy.add}
              icon={<Icon name="plus" className="size-4" />}
              onClick={page.create}
            />
          ) : null
        }
      />
      <AnnouncementFilters list={page} />
      {page.reachSender ? (
        // A fresh first page for each sender.
        <ReachCard key={page.reachSender} sponsorId={page.reachSender} />
      ) : (
        <>
          {page.rows.length > 0 ? (
            <AnnouncementsTable rows={page.rows} onOpen={page.open} />
          ) : (
            <StateMessage
              isLoading={page.isLoading}
              error={page.error}
              onRetry={page.retry}
              empty={copy.empty}
            />
          )}
          <Pager
            showing={page.showing}
            canGoBack={page.canGoBack}
            canGoOn={page.canGoOn}
            onPrevious={page.previous}
            onNext={page.next}
          />
        </>
      )}
      {page.person.isChoosing ? (
        <ChooseDoctorDialog
          onChoose={page.person.pick}
          onClose={page.person.close}
        />
      ) : null}
    </div>
  );
}
