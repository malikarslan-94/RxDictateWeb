import { PageHeader, StateMessage } from '@/components';
import { Button, Icon } from '@/ui';

import { AnnouncementEditor } from '../components/AnnouncementEditor';
import { WithdrawAnnouncementDialog } from '../components/WithdrawAnnouncementDialog';
import { announcementsCopy } from '../copy';
import { useAnnouncementPage } from '../hooks/useAnnouncementPage';

const copy = announcementsCopy.editor;

/** Writing a new announcement, or one already made: edit, publish, take down. */
export function AnnouncementEditorScreen() {
  const page = useAnnouncementPage();
  const isReady = page.isNew || page.view !== null;

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="bell"
        title={page.title}
        meta={page.meta}
        actions={
          <Button
            label={copy.back}
            variant="secondary"
            icon={<Icon name="chevronLeft" className="size-4" />}
            onClick={page.back}
          />
        }
      />
      {isReady ? (
        // A fresh form for each announcement, filled from what was loaded.
        <AnnouncementEditor key={page.view?.id ?? 'new'} page={page} />
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
        />
      )}
      {page.isAskingWithdraw && page.view ? (
        <WithdrawAnnouncementDialog
          title={page.view.title}
          isWithdrawing={page.isWithdrawing}
          onConfirm={() => void page.withdraw()}
          onClose={page.closeWithdraw}
        />
      ) : null}
    </div>
  );
}
