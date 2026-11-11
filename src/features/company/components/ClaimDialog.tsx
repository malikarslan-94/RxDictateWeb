import { FormInput } from '@/components';
import { Banner, Button, Dialog } from '@/ui';

import { CLAIM_FORM_ID } from '../constants';
import { companyCopy } from '../copy';
import { useClaimForm } from '../hooks/useClaimForm';

const copy = companyCopy;

export type ClaimDialogProps = {
  onClose: () => void;
};

/** Claim a product already on the DRAP list, by its registration number. */
export function ClaimDialog({ onClose }: ClaimDialogProps) {
  const form = useClaimForm(onClose);
  return (
    <Dialog
      title={copy.claim.title}
      description={copy.claim.body}
      onClose={onClose}
      actions={
        <>
          <Button
            label={copy.form.cancel}
            variant="secondary"
            onClick={onClose}
          />
          <Button
            type="submit"
            form={CLAIM_FORM_ID}
            label={copy.claim.send}
            loading={form.isSaving}
          />
        </>
      }
    >
      <form
        id={CLAIM_FORM_ID}
        onSubmit={form.submit}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormInput
          control={form.control}
          name="registrationNo"
          label={copy.form.registrationNo}
          autoFocus
        />
        {form.formError ? (
          <Banner tone="danger">{form.formError}</Banner>
        ) : null}
      </form>
    </Dialog>
  );
}
