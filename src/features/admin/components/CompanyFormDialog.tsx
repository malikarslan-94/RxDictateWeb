import { FormInput, FormPhoneInput, FormSelect } from '@/components';
import type { CompanyView } from '@/contract';
import { Banner, Button, Dialog } from '@/ui';

import { COMPANY_FORM_ID } from '../constants';
import { adminCopy } from '../copy';
import { useCompanyForm } from '../hooks/useCompanyForm';

const copy = adminCopy.form;

export type CompanyFormDialogProps = {
  /** The company to edit, or null to add one. */
  company: CompanyView | null;
  onClose: () => void;
};

/** A company's details, and for a new one, who runs it. */
export function CompanyFormDialog({
  company,
  onClose,
}: CompanyFormDialogProps) {
  const form = useCompanyForm({ company, onSaved: onClose });

  return (
    <Dialog
      title={form.title}
      width="wide"
      onClose={onClose}
      actions={
        <>
          <Button label={copy.cancel} variant="secondary" onClick={onClose} />
          <Button
            type="submit"
            form={COMPANY_FORM_ID}
            label={form.submitLabel}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={COMPANY_FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-5"
        noValidate
      >
        <FormInput
          control={form.control}
          name="name"
          label={copy.name}
          autoFocus
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="secpRegNo"
            label={copy.secpRegNo}
          />
          <FormInput
            control={form.control}
            name="drapLicenceNo"
            label={copy.drapLicenceNo}
          />
        </div>
        <FormInput control={form.control} name="address" label={copy.address} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="province"
            label={copy.province}
            placeholder={copy.provincePlaceholder}
            options={form.provinceOptions}
          />
          <FormInput control={form.control} name="city" label={copy.city} />
        </div>
        <FormPhoneInput
          control={form.control}
          name="contactPhone"
          label={copy.contactPhone}
        />
        {form.isNew ? (
          <section className="flex flex-col gap-4 border-t border-border pt-5">
            <div>
              <h3 className="text-section">{copy.adminTitle}</h3>
              <p className="text-meta text-ink-secondary">{copy.adminHint}</p>
            </div>
            <FormInput
              control={form.control}
              name="adminName"
              label={copy.adminName}
            />
            <FormPhoneInput
              control={form.control}
              name="adminPhone"
              label={copy.adminPhone}
            />
          </section>
        ) : null}
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
