import { PageHeader, StateMessage } from '@/components';
import { SubmissionDetail } from '@/features/submissions';
import { Button, Icon } from '@/ui';

import { ProductFormDialog } from '../components/ProductFormDialog';
import { companyCopy } from '../copy';
import { useCompanySubmission } from '../hooks/useCompanySubmission';

const copy = companyCopy;

/** One of this company's submissions: withdraw it, or correct it and send it again. */
export function CompanySubmissionScreen() {
  const page = useCompanySubmission();
  const submission = page.submission;

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="clipboard"
        title={submission.title}
        meta={submission.meta}
        actions={
          <Button
            label={copy.submissions.back}
            variant="secondary"
            icon={<Icon name="chevronLeft" className="size-4" />}
            onClick={page.back}
          />
        }
      />
      {submission.view ? (
        <div className="flex max-w-4xl flex-col gap-5">
          <SubmissionDetail submission={submission} />
          <div className="flex flex-wrap justify-end gap-3">
            {submission.canWithdraw ? (
              <Button
                label={copy.submissions.withdraw}
                variant="secondary"
                loading={submission.isWithdrawing}
                onClick={submission.withdraw}
              />
            ) : null}
            {page.canSendAgain ? (
              <Button
                label={copy.submissions.sendAgain}
                loading={submission.isResubmitting}
                onClick={submission.sendAgain}
              />
            ) : null}
            {page.canCorrect ? (
              <Button label={page.correctLabel} onClick={page.openCorrect} />
            ) : null}
          </div>
        </div>
      ) : (
        <StateMessage
          isLoading={submission.isLoading}
          error={submission.error}
          onRetry={submission.retry}
        />
      )}
      {page.isCorrecting ? (
        <ProductFormDialog
          title={copy.form.resubmitTitle}
          initial={page.initial}
          withRegistrationNo={page.withRegistrationNo}
          onSend={page.sendCorrection}
          onClose={page.closeCorrect}
        />
      ) : null}
    </div>
  );
}
