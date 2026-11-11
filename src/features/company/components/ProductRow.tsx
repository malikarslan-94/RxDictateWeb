import type { CompanyProductView, SubmissionSummary } from '@/contract';
import { SubmissionStatusChip } from '@/features/submissions';
import { StatusChip, Td, TextLink, Tr } from '@/ui';

import { companyCopy } from '../copy';

const copy = companyCopy.products;

export type ProductRowProps = {
  row: {
    title: string;
    composition: string;
    registrationNo: string;
    pack: string;
    status: string;
    isLive: boolean;
    review: SubmissionSummary | null;
    product: CompanyProductView;
  };
  onEdit: () => void;
  onDiscontinue: () => void;
};

/** One live product, with its latest review and what can be sent about it. */
export function ProductRow({ row, onEdit, onDiscontinue }: ProductRowProps) {
  return (
    <Tr>
      <Td>
        <p className="font-bold">{row.title}</p>
        <p className="text-meta text-ink-secondary">{row.composition}</p>
      </Td>
      <Td>{row.registrationNo}</Td>
      <Td>{row.pack}</Td>
      <Td>
        <StatusChip
          label={row.status}
          tone={row.isLive ? 'ready' : 'neutral'}
        />
      </Td>
      <Td>
        {row.review ? (
          <div className="flex flex-col gap-1">
            <SubmissionStatusChip status={row.review.status} />
            {row.review.note ? (
              <p className="text-meta text-ink-secondary">{row.review.note}</p>
            ) : null}
          </div>
        ) : null}
      </Td>
      <Td className="text-right">
        {row.isLive ? (
          <div className="flex justify-end gap-4">
            <TextLink label={copy.edit} tone="muted" onClick={onEdit} />
            <TextLink
              label={copy.discontinue}
              tone="danger"
              onClick={onDiscontinue}
            />
          </div>
        ) : null}
      </Td>
    </Tr>
  );
}
