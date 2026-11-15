import { FormCheckbox } from '@/components';
import { Button, Dialog } from '@/ui';

import { announcementsCopy } from '../copy';
import { useRegisterForm } from '../hooks/useRegisterForm';
import type { SlotItem } from '../types';

const copy = announcementsCopy.register;
const REGISTER_FORM_ID = 'announcement-register-form';

export type RegisterDialogProps = { item: SlotItem; onClose: () => void };

/** Registering for a seminar or an event, with the person's consent to share. */
export function RegisterDialog({ item, onClose }: RegisterDialogProps) {
  const form = useRegisterForm(item.id, onClose);

  return (
    <Dialog
      title={copy.title(item.title)}
      description={copy.body}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.cancel} variant="secondary" onClick={onClose} />
          <Button
            label={copy.confirm}
            type="submit"
            form={REGISTER_FORM_ID}
            loading={form.isSending}
          />
        </>
      }
    >
      <form id={REGISTER_FORM_ID} onSubmit={form.submit} noValidate>
        <FormCheckbox
          control={form.control}
          name="consent"
          label={copy.consent}
        />
      </form>
    </Dialog>
  );
}
