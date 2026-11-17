import { PageHeader, StateMessage } from '@/components';
import { Button, Icon } from '@/ui';

import { DuplicatesCard } from '../components/DuplicatesCard';
import { NoteDialog } from '../components/NoteDialog';
import { SubmissionDetail } from '../components/SubmissionDetail';
import { NoteMode } from '../constants';
import { submissionsCopy } from '../copy';
import { useReviewItem } from '../hooks/useReviewItem';

const copy = submissionsCopy;

/** One submission, for a reviewer to decide. */
export function ReviewItemScreen() {
  const { submission, back } = useReviewItem();
  const view = submission.view;

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="clipboard"
        title={submission.title}
        meta={submission.meta}
        actions={
          <Button
            label={copy.detail.back}
            variant="secondary"
            icon={<Icon name="chevronLeft" className="size-4" />}
            onClick={back}
          />
        }
      />
      {view ? (
        <div className="flex max-w-4xl flex-col gap-5">
          <SubmissionDetail
            submission={submission}
            extra={
              submission.isAnnouncement ? null : (
                <DuplicatesCard submission={submission} />
              )
            }
          />
          {submission.openDraft ? (
            <div className="flex justify-end">
              <Button
                label={copy.actions.openDraft}
                onClick={submission.openDraft}
              />
            </div>
          ) : null}
          {submission.mayDecide ? (
            <div className="flex flex-wrap justify-end gap-3">
              <Button
                label={copy.actions.reject}
                variant="destructive"
                onClick={() => submission.askNote({ mode: NoteMode.reject })}
              />
              <Button
                label={copy.actions.requestChanges}
                variant="secondary"
                onClick={() => submission.askNote({ mode: NoteMode.changes })}
              />
              <Button
                label={submission.approveLabel}
                loading={submission.isApproving}
                onClick={() => void submission.approve()}
              />
            </div>
          ) : null}
        </div>
      ) : (
        <StateMessage
          isLoading={submission.isLoading}
          error={submission.error}
          onRetry={submission.retry}
        />
      )}
      {view && submission.note ? (
        <NoteDialog
          submissionId={view.id}
          request={submission.note}
          onClose={submission.closeNote}
        />
      ) : null}
    </div>
  );
}
