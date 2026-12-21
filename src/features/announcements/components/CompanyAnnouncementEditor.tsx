import { Banner, Button, FloatingActions } from '@/ui';

import { COMPANY_ANNOUNCEMENT_FORM_ID } from '../constants';
import { announcementsCopy } from '../copy';
import { useCompanyAnnouncementForm } from '../hooks/useCompanyAnnouncementForm';
import type { CompanyAnnouncementFormOptions } from '../hooks/useCompanyAnnouncementForm';
import { AnnouncementPreview } from './AnnouncementPreview';
import { EditorAudienceSection } from './EditorAudienceSection';
import { EditorContentSection } from './EditorContentSection';
import { EditorDisplaySection } from './EditorDisplaySection';
import { EditorEventSection } from './EditorEventSection';

const copy = announcementsCopy;

export type CompanyAnnouncementEditorProps = CompanyAnnouncementFormOptions & {
  /** Above the form: the company's allowance, when it has one. */
  note: string | null;
};

/**
 * A company's announcement, written to send for review: the console's
 * editor without the sponsor, the slots, the priority or the cap.
 */
export function CompanyAnnouncementEditor({
  note,
  ...options
}: CompanyAnnouncementEditorProps) {
  const editor = useCompanyAnnouncementForm(options);
  const sendButton = (
    <Button
      label={copy.company.send}
      type="submit"
      form={COMPANY_ANNOUNCEMENT_FORM_ID}
      loading={editor.isSending}
    />
  );

  return (
    // The preview beside the form from 1024 up; under it in a narrower window.
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <form
        id={COMPANY_ANNOUNCEMENT_FORM_ID}
        onSubmit={editor.submit}
        noValidate
        className="flex min-w-0 flex-1 flex-col gap-6"
      >
        <Banner tone="info">
          <p>{copy.company.reviewNote}</p>
          {note ? <p>{note}</p> : null}
        </Banner>
        <EditorContentSection form={editor.form} />
        {editor.isDated ? <EditorEventSection form={editor.form} /> : null}
        <EditorAudienceSection form={editor.form} />
        <EditorDisplaySection form={editor.form} />
        {editor.failure ? (
          <Banner tone="danger">{editor.failure}</Banner>
        ) : null}
        <div
          ref={editor.watchSendRow}
          className="flex items-center justify-end gap-3"
        >
          {sendButton}
        </div>
        <FloatingActions
          visible={editor.isSendFloating}
          message={copy.editor.unsaved}
        >
          {sendButton}
        </FloatingActions>
      </form>
      <aside className="flex flex-col gap-6 lg:w-panel lg:shrink-0">
        <AnnouncementPreview item={editor.preview} />
      </aside>
    </div>
  );
}
