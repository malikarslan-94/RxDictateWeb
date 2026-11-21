import { useEffect, useRef, useState } from 'react';
import { useController, useWatch } from 'react-hook-form';
import type { Control } from 'react-hook-form';
import { skipToken } from '@reduxjs/toolkit/query';

import { drugStatusSchema } from '@/contract';
import type { AnnouncementProductRef } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';

import {
  useSearchAnnouncementProductsQuery,
  useSearchOwnProductsQuery,
} from '../api';
import {
  AnnouncementKind,
  PRODUCT_SEARCH_DEBOUNCE_MS,
  PRODUCT_SEARCH_LIMIT,
} from '../constants';
import { announcementsCopy } from '../copy';
import type { AnnouncementForm } from '../schemas';
import type { ProductRow } from '../types';
import { productNameOf, toOwnProductRow, toProductRow } from '../utils';

const copy = announcementsCopy.editor;
const DrugStatus = drugStatusSchema.enum;

const startingProduct = (
  drugId: string,
  product: AnnouncementProductRef | null,
): ProductRow | null =>
  drugId
    ? {
        id: drugId,
        name: productNameOf(product) ?? copy.productGone,
        detail: null,
      }
    : null;

/**
 * A product announcement's medicine: one of the sponsor's own active
 * national medicines, listed as they type. The server takes only the
 * sponsor's own, so choosing another sponsor clears it. A company (`isOwn`)
 * chooses from its own live products. `saved` names the medicine the form
 * starts with, as the server sent it (null when it's gone from the catalog).
 */
export function useProductPicker(
  control: Control<AnnouncementForm, unknown, AnnouncementForm>,
  saved: AnnouncementProductRef | null,
  isOwn = false,
) {
  const { field, fieldState } = useController({ control, name: 'drugId' });
  const [kind, sponsorId] = useWatch({ control, name: ['kind', 'sponsorId'] });
  const [text, setText] = useState('');
  const [chosen, setChosen] = useState(() =>
    startingProduct(field.value, saved),
  );
  const q = useDebounce(text.trim(), PRODUCT_SEARCH_DEBOUNCE_MS);
  const isChoosing =
    kind === AnnouncementKind.product && sponsorId !== '' && !field.value;
  const catalog = useSearchAnnouncementProductsQuery(
    isChoosing && !isOwn
      ? { q, sponsorId, limit: PRODUCT_SEARCH_LIMIT }
      : skipToken,
  );
  const own = useSearchOwnProductsQuery(
    isChoosing && isOwn
      ? { q, page: 1, limit: PRODUCT_SEARCH_LIMIT }
      : skipToken,
  );
  const search = isOwn ? own : catalog;
  const found = isOwn
    ? (own.data ?? [])
        .filter((product) => product.status === DrugStatus.active)
        .map(toOwnProductRow)
    : (catalog.data ?? []).map(toProductRow);
  const { onChange } = field;

  const sponsorSeen = useRef(sponsorId);
  useEffect(() => {
    if (sponsorSeen.current === sponsorId) return;
    sponsorSeen.current = sponsorId;
    onChange('');
  }, [sponsorId, onChange]);

  const rows = isChoosing ? found : [];
  const isEmpty = isChoosing && search.isSuccess && !search.isFetching;
  const noMatch = isOwn ? copy.ownProductNoMatch : copy.productNoMatch;
  const none = isOwn ? copy.ownProductNone : copy.productNone;

  return {
    chosen: field.value && chosen?.id === field.value ? chosen : null,
    change: () => onChange(''),
    needsSponsor: sponsorId === '',
    inputRef: field.ref,
    onBlur: field.onBlur,
    placeholder: isOwn ? copy.ownProductSearch : copy.productSearch,
    text,
    setText,
    isSearching: search.isFetching,
    rows: rows.map((row) => ({
      ...row,
      choose: () => {
        setChosen(row);
        onChange(row.id);
      },
    })),
    emptyText: isEmpty && rows.length === 0 ? (q ? noMatch : none) : null,
    error: fieldState.error?.message,
  };
}

export type ProductPicker = ReturnType<typeof useProductPicker>;
