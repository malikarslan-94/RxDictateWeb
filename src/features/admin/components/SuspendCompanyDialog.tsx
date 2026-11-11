import { Button, Dialog } from '@/ui';

import { adminCopy } from '../copy';

const copy = adminCopy.company.suspendDialog;

export type SuspendCompanyDialogProps = {
  name: string;
  isSuspending: boolean;
  onSuspend: () => void;
  onClose: () => void;
};

/** Confirm before suspending a company. */
export function SuspendCompanyDialog({
  name,
  isSuspending,
  onSuspend,
  onClose,
}: SuspendCompanyDialogProps) {
  return (
    <Dialog
      title={copy.title(name)}
      description={copy.body}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.keep} variant="secondary" onClick={onClose} />
          <Button
            label={copy.confirm}
            variant="destructive"
            loading={isSuspending}
            onClick={onSuspend}
          />
        </>
      }
    />
  );
}
