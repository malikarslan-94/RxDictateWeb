import { Banner, Button, FloatingActions, TextLink } from '@/ui';

import { ANNOUNCEMENT_FORM_ID } from '../constants';
import { announcementsCopy } from '../copy';
import { useAnnouncementForm } from '../hooks/useAnnouncementForm';
import type { AnnouncementPage } from '../hooks/useAnnouncementPage';
import { AnnouncementPreview } from './AnnouncementPreview';
import { EditorAudienceSection } from './EditorAudienceSection';
import { EditorContentSection } from './EditorContentSection';
import { EditorDisplaySection } from './EditorDisplaySection';
import { EditorEventSection } from './EditorEventSection';
import { PeopleField } from './PeopleField';
import { ReachCard } from './ReachCard';
import { RegistrationsCard } from './RegistrationsCard';
import { StatsCard } from './StatsCard';

const copy = announcementsCopy.editor;

export type AnnouncementEditorProps = { page: AnnouncementPage };

/** The form, its preview beside it, and how a live one is doing. */
export function AnnouncementEditor({ page }: AnnouncementEditorProps) {
  const form = useAnnouncementForm(page.view);
  const view = page.view;
  const saveButton = (
    <Button
      label={form.saveLabel}
      type="submit"
      form={ANNOUNCEMENT_FORM_ID}
      variant={page.canPublish ? 'secondary' : 'primary'}
      loading={form.isSaving}
    />
  );

  return (
    <div className="flex flex-col gap-6">
      {/* The preview beside the form from 1024 up; under it in a narrower window. */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <form
          id={ANNOUNCEMENT_FORM_ID}
          onSubmit={form.submit}
          noValidate
          className="flex min-w-0 flex-1 flex-col gap-6"
        >
          {page.withdrawnNote ? (
            <Banner tone="warning">{page.withdrawnNote}</Banner>
          ) : null}
          {page.sentByNote ? (
            <Banner
              tone="info"
              action={
                page.openReview ? (
                  <TextLink label={copy.seeReview} onClick={page.openReview} />
                ) : undefined
              }
            >
              {page.sentByNote}
            </Banner>
          ) : null}
          {/* min-w-0: a fieldset is as wide as its widest row unless told otherwise. */}
          <fieldset
            disabled={page.isReadOnly}
            className="flex min-w-0 flex-col gap-6"
          >
            <EditorContentSection form={form} />
            {form.isDated ? <EditorEventSection form={form} /> : null}
            <EditorAudienceSection form={form}>
              <PeopleField people={form.people} />
            </EditorAudienceSection>
            <EditorDisplaySection form={form} />
          </fieldset>
          {form.failure ? <Banner tone="danger">{form.failure}</Banner> : null}
          {page.isReadOnly ? null : (
            <div
              ref={form.watchSaveRow}
              className="flex items-center justify-end gap-3"
            >
              {page.canPublish && form.isDirty ? (
                <p className="mr-auto text-meta text-ink-secondary">
                  {copy.saveBeforePublish}
                </p>
              ) : null}
              {page.canWithdraw ? (
                <Button
                  label={copy.withdraw}
                  variant="destructive"
                  onClick={page.askWithdraw}
                />
              ) : null}
              {saveButton}
              {page.canPublish ? (
                <Button
                  label={copy.publish}
                  disabled={form.isDirty}
                  loading={page.isPublishing}
                  onClick={() => void page.publish()}
                />
              ) : null}
            </div>
          )}
          <FloatingActions visible={form.isSaveFloating} message={copy.unsaved}>
            {saveButton}
          </FloatingActions>
        </form>
        <aside className="flex flex-col gap-6 lg:w-panel lg:shrink-0">
          <AnnouncementPreview item={form.preview} />
          {view && page.showsStats ? (
            <StatsCard announcementId={view.id} />
          ) : null}
        </aside>
      </div>
      {view && page.showsRegistrations ? (
        <RegistrationsCard announcementId={view.id} title={view.title} />
      ) : null}
      {view && page.showsReach ? <ReachCard announcementId={view.id} /> : null}
    </div>
  );
}
