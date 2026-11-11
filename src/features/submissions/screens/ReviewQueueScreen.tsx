import { PageHeader, Pager, StateMessage } from '@/components';

import { SubmissionFilters } from '../components/SubmissionFilters';
import { SubmissionsTable } from '../components/SubmissionsTable';
import { submissionsCopy } from '../copy';
import { useReviewQueue } from '../hooks/useReviewQueue';

const copy = submissionsCopy.queue;

/** RxDictate's review queue: what companies and clinics have sent. */
export function ReviewQueueScreen() {
  const { list, open } = useReviewQueue();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader icon="clipboard" title={copy.title} meta={copy.meta} />
      <SubmissionFilters list={list} />
      {list.rows.length > 0 ? (
        <SubmissionsTable rows={list.rows} showSender onOpen={open} />
      ) : (
        <StateMessage
          isLoading={list.isLoading}
          error={list.error}
          onRetry={list.retry}
          empty={copy.empty}
        />
      )}
      <Pager
        showing={list.showing}
        canGoBack={list.canGoBack}
        canGoOn={list.canGoOn}
        onPrevious={list.previous}
        onNext={list.next}
      />
    </div>
  );
}
