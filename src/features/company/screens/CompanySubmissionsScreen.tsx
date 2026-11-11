import { PageHeader, Pager, StateMessage } from '@/components';
import { SubmissionFilters, SubmissionsTable } from '@/features/submissions';

import { companyCopy } from '../copy';
import { useCompanySubmissions } from '../hooks/useCompanySubmissions';

const copy = companyCopy.submissions;

/** What this company has sent RxDictate, and where each one stands. */
export function CompanySubmissionsScreen() {
  const { list, open } = useCompanySubmissions();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader icon="clipboard" title={copy.title} meta={copy.meta} />
      <SubmissionFilters list={list} />
      {list.rows.length > 0 ? (
        <SubmissionsTable rows={list.rows} onOpen={open} />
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
