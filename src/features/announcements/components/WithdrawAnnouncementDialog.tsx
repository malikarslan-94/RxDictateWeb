import { Button, Dialog } from '@/ui';

import { announcementsCopy } from '../copy';

const copy = announcementsCopy.withdrawDialog;

export type WithdrawAnnouncementDialogProps = {
  title: string;
  isWithdrawing: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

/** Taking a live announcement down, for good. */
export function WithdrawAnnouncementDialog({
  title,
  isWithdrawing,
  onConfirm,
  onClose,
}: WithdrawAnnouncementDialogProps) {
  return (
    <Dialog
      title={copy.title(title)}
      description={copy.body}
      onClose={onClose}
      actions={
        <>
          <Button label={copy.keep} variant="secondary" onClick={onClose} />
          <Button
            label={copy.confirm}
            variant="destructive"
            loading={isWithdrawing}
            onClick={onConfirm}
          />
        </>
      }
    />
  );
}
