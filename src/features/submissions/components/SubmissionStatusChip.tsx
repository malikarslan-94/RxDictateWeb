import type { SubmissionStatus } from '@/contract';
import { StatusChip } from '@/ui';

import { statusMark } from '../utils';

export type SubmissionStatusChipProps = {
  status: SubmissionStatus;
};

/** Where a submission stands, in its status colour. */
export function SubmissionStatusChip({ status }: SubmissionStatusChipProps) {
  const mark = statusMark(status);
  return <StatusChip label={mark.label} tone={mark.tone} />;
}
