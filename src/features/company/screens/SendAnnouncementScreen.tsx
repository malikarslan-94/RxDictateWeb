import { PageHeader, StateMessage } from '@/components';
import { CompanyAnnouncementEditor } from '@/features/announcements';
import { Button, Icon } from '@/ui';

import { companyCopy } from '../copy';
import { useSendAnnouncement } from '../hooks/useSendAnnouncement';

const copy = companyCopy.send;

/** A new announcement to send for review, or one RxDictate sent back, corrected. */
export function SendAnnouncementScreen() {
  const page = useSendAnnouncement();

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
      {page.isReady ? (
        // A fresh form for each one, filled from what was sent before.
        <CompanyAnnouncementEditor
          key={page.editorKey}
          companyId={page.companyId}
          companyName={page.companyName}
          initial={page.initial}
          announcement={page.announcement}
          note={page.note}
          onSend={page.onSend}
        />
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
        />
      )}
    </div>
  );
}
