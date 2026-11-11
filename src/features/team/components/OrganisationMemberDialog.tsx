import { FormChoiceChips, FormInput, FormPhoneInput } from '@/components';
import { Banner, Button, Dialog } from '@/ui';

import { teamCopy } from '../copy';
import { useOrganisationMemberDialog } from '../hooks/useOrganisationMemberDialog';

const copy = teamCopy.organisation;
const FORM_ID = 'organisation-member-form';

export type OrganisationMemberDialogProps = {
  onClose: () => void;
};

/** Add someone to a company or to RxDictate by phone, with a role. */
export function OrganisationMemberDialog({
  onClose,
}: OrganisationMemberDialogProps) {
  const form = useOrganisationMemberDialog(onClose);
  return (
    <Dialog
      title={copy.dialogTitle}
      onClose={onClose}
      actions={
        <>
          <Button
            label={teamCopy.dialog.cancel}
            variant="secondary"
            onClick={onClose}
          />
          <Button
            type="submit"
            form={FORM_ID}
            label={copy.add}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-5"
        noValidate
      >
        <FormInput
          control={form.control}
          name="name"
          label={teamCopy.fields.name}
          placeholder={copy.namePlaceholder}
          autoFocus
        />
        <FormPhoneInput
          control={form.control}
          name="phone"
          label={teamCopy.fields.phone}
        />
        <FormChoiceChips
          control={form.control}
          name="role"
          label={copy.role}
          options={form.roleOptions}
        />
        <p className="text-meta text-ink-secondary">{copy.sms}</p>
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
