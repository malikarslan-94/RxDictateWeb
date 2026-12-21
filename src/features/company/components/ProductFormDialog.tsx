import { FormInput, FormSelect } from '@/components';
import { Banner, Button, Dialog } from '@/ui';

import { PRODUCT_FORM_ID } from '../constants';
import { companyCopy } from '../copy';
import { useProductForm } from '../hooks/useProductForm';
import type { ProductInput, ProductValues } from '../schemas';

const copy = companyCopy.form;

export type ProductFormDialogProps = {
  title: string;
  initial: ProductInput;
  /** A new product names its registration number; a change can't. */
  withRegistrationNo: boolean;
  onSend: (values: ProductValues) => Promise<unknown>;
  onClose: () => void;
};

/** A product's details, sent to RxDictate for review. */
export function ProductFormDialog({
  title,
  initial,
  withRegistrationNo,
  onSend,
  onClose,
}: ProductFormDialogProps) {
  const form = useProductForm({
    initial,
    withRegistrationNo,
    onSend,
    onSaved: onClose,
  });

  return (
    <Dialog
      title={title}
      description={copy.note}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.cancel} variant="secondary" onClick={onClose} />
          <Button
            type="submit"
            form={PRODUCT_FORM_ID}
            label={copy.send}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={PRODUCT_FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-5"
        noValidate
      >
        {form.withRegistrationNo ? (
          <FormInput
            control={form.control}
            name="registrationNo"
            label={copy.registrationNo}
            autoFocus
          />
        ) : null}
        <FormInput
          control={form.control}
          name="brand"
          label={copy.brand}
          autoFocus={!form.withRegistrationNo}
        />
        <FormInput
          control={form.control}
          name="composition"
          label={copy.composition}
          placeholder={copy.compositionPlaceholder}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            control={form.control}
            name="strength"
            label={copy.strength}
          />
          <FormSelect
            control={form.control}
            name="form"
            label={copy.form}
            options={form.formOptions}
          />
          <FormInput
            control={form.control}
            name="pack"
            label={copy.pack}
            placeholder={copy.packPlaceholder}
          />
        </div>
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
