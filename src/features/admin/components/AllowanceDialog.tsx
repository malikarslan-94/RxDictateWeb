import { FormInput } from '@/components';
import type { CompanyView } from '@/contract';
import { Banner, Button, Dialog } from '@/ui';

import { ALLOWANCE_FORM_ID } from '../constants';
import { adminCopy } from '../copy';
import { useAllowanceForm } from '../hooks/useAllowanceForm';

const copy = adminCopy.allowanceForm;

export type AllowanceDialogProps = {
  company: CompanyView;
  onClose: () => void;
};

/** How many announcements a company may publish a month, and to how many people. */
export function AllowanceDialog({ company, onClose }: AllowanceDialogProps) {
  const form = useAllowanceForm({ company, onSaved: onClose });

  return (
    <Dialog
      title={copy.title(company.name)}
      description={adminCopy.company.allowance.hint}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.cancel} variant="secondary" onClick={onClose} />
          <Button
            type="submit"
            form={ALLOWANCE_FORM_ID}
            label={copy.save}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={ALLOWANCE_FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-5"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="postsPerMonth"
            label={copy.posts}
            hint={copy.hint}
            inputMode="numeric"
            autoFocus
          />
          <FormInput
            control={form.control}
            name="peoplePerPost"
            label={copy.people}
            hint={copy.hint}
            inputMode="numeric"
          />
        </div>
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
