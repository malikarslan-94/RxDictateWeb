import { PrintPreview, StateMessage } from '@/components';
import { ProfileFields } from '@/features/clinic';
import { Banner, Button, Card, FloatingActions, StatusChip } from '@/ui';

import { SettingsLayout } from '../components/SettingsLayout';
import { settingsCopy } from '../copy';
import { useProfileSettings } from '../hooks/useProfileSettings';

const copy = settingsCopy.profile;

/**
 * The doctor's name and credentials, and the signature they print with, beside
 * the page they go on.
 */
export function ProfileSettingsScreen() {
  const profile = useProfileSettings();
  const { watchSaveRow } = profile;

  return (
    <SettingsLayout
      title={settingsCopy.sections.profile}
      aside={
        profile.preview ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-group text-ink-secondary uppercase">
                {copy.preview}
              </h2>
              <StatusChip
                label={copy.previewLive}
                tone="active"
                icon="printer"
              />
            </div>
            <div className="overflow-hidden rounded-md border border-border bg-paper">
              <PrintPreview
                printout={profile.preview.printout}
                options={profile.preview.options}
              />
            </div>
            <p className="text-meta text-ink-secondary">{copy.previewHint}</p>
          </>
        ) : null
      }
    >
      <p className="text-body text-ink-secondary">{copy.subtitle}</p>
      {profile.isLoading ? (
        <StateMessage isLoading />
      ) : (
        <form
          onSubmit={profile.submit}
          noValidate
          className="flex flex-col gap-5"
        >
          <Card className="flex flex-col gap-5">
            <ProfileFields
              control={profile.control}
              showClinicName
              showSpecialties
            />
          </Card>
          <Card className="flex flex-col gap-3">
            <h2 className="text-section">{copy.signature}</h2>
            <p className="border-b border-border pb-2 text-title italic">
              {profile.signature}
            </p>
            <p className="text-meta text-ink-secondary">{copy.signatureHint}</p>
          </Card>
          {profile.formError ? (
            <Banner tone="danger">{profile.formError}</Banner>
          ) : null}
          <div ref={watchSaveRow} className="flex justify-end">
            <Button
              type="submit"
              label={copy.save}
              loading={profile.isSaving}
            />
          </div>
          <FloatingActions
            visible={profile.isSaveFloating}
            message={copy.unsaved}
          >
            <Button
              type="submit"
              label={copy.save}
              size="medium"
              loading={profile.isSaving}
            />
          </FloatingActions>
        </form>
      )}
    </SettingsLayout>
  );
}
