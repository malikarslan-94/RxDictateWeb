import { useState } from 'react';

import { Action } from '@/constants/roles';
import { useResubmitSubmissionMutation } from '@/features/submissions';
import { useCan } from '@/hooks/useCan';
import { useDebounce } from '@/hooks/useDebounce';
import { messageFor, toApiError } from '@/lib/api';

import {
  useListDrugListQuery,
  useProposeDrugMutation,
  useRemoveDrugListItemMutation,
} from '../api';
import {
  DRUG_SEARCH_DEBOUNCE_MS,
  DrugListOwner,
  LIST_PAGE_SIZE,
} from '../constants';
import { medicinesCopy } from '../copy';
import type { DrugListRow, MedicineDialog } from '../types';
import { toListRow } from '../utils';

const copy = medicinesCopy.lists;

/** One medicine list: search it, page through it, add, correct, take off, and propose the clinic's own. */
export function useDrugList(owner: DrugListOwner) {
  const [text, setText] = useState('');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<MedicineDialog | null>(null);
  const q = useDebounce(text.trim(), DRUG_SEARCH_DEBOUNCE_MS);
  const list = useListDrugListQuery({
    owner,
    q,
    page,
    limit: LIST_PAGE_SIZE,
  });
  const [removeItem] = useRemoveDrugListItemMutation();
  const [propose] = useProposeDrugMutation();
  const [resubmit] = useResubmitSubmissionMutation();
  // Only the clinic's own items go to the national catalog.
  const canPropose =
    useCan(Action['drug.propose']) && owner === DrugListOwner.clinic;
  // A file goes only onto the clinic's list, and only on the web.
  const canUpload =
    useCan(Action['drugList.clinic.manage']) && owner === DrugListOwner.clinic;

  const rows = (list.data?.items ?? []).map(toListRow);
  const total = list.data?.total ?? 0;
  const start = (page - 1) * LIST_PAGE_SIZE;

  return {
    hint: copy.hint[owner],
    text,
    setText: (next: string) => {
      setText(next);
      setPage(1);
    },
    rows,
    isLoading: list.isLoading,
    error: list.error ? messageFor(toApiError(list.error)) : undefined,
    retry: list.refetch,
    emptyText: q ? copy.noMatch : copy.empty[owner],
    showing:
      total > 0
        ? copy.showing(
            start + 1,
            Math.min(start + LIST_PAGE_SIZE, total),
            total,
          )
        : '',
    canGoBack: page > 1,
    canGoOn: start + LIST_PAGE_SIZE < total,
    previous: () => setPage((current) => current - 1),
    next: () => setPage((current) => current + 1),
    remove: (row: DrugListRow) => {
      removeItem({ owner, drugId: row.id });
      // Taking off the last line of a page shouldn't leave an empty page.
      if (rows.length === 1 && page > 1) setPage(page - 1);
    },
    canPropose,
    propose: (row: DrugListRow) => propose(row.id),
    /** As the item now stands: correct it first, then send it again. */
    sendAgain: (row: DrugListRow) =>
      row.proposal && resubmit({ id: row.proposal.id, body: {} }),
    dialog,
    openAdd: () => setDialog({ kind: 'add' }),
    canUpload,
    openUpload: () => setDialog({ kind: 'upload' }),
    openOwn: (name: string) => setDialog({ kind: 'own', name }),
    openEdit: (row: DrugListRow) => setDialog({ kind: 'edit', drug: row.drug }),
    closeDialog: () => setDialog(null),
  };
}
