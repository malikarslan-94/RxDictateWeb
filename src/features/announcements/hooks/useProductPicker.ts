import { useEffect, useRef, useState } from 'react';
import { useController, useWatch } from 'react-hook-form';
import type { Control } from 'react-hook-form';
import { skipToken } from '@reduxjs/toolkit/query';

import type { AnnouncementView } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';

import { useSearchAnnouncementProductsQuery } from '../api';
import {
  AnnouncementKind,
  PRODUCT_SEARCH_DEBOUNCE_MS,
  PRODUCT_SEARCH_LIMIT,
} from '../constants';
import { announcementsCopy } from '../copy';
import type { AnnouncementForm } from '../schemas';
import type { ProductRow } from '../types';
import { productNameOf, toProductRow } from '../utils';

const copy = announcementsCopy.editor;

const startingProduct = (view: AnnouncementView | null): ProductRow | null => {
  if (!view?.drugId) return null;
  return {
    id: view.drugId,
    name: productNameOf(view.product) ?? copy.productGone,
    detail: null,
  };
};

/**
 * A product announcement's medicine: one of the sponsor's own active
 * national medicines, listed as they type. The server takes only the
 * sponsor's own, so choosing another sponsor clears it.
 */
export function useProductPicker(
  control: Control<AnnouncementForm, unknown, AnnouncementForm>,
  view: AnnouncementView | null,
) {
  const { field, fieldState } = useController({ control, name: 'drugId' });
  const [kind, sponsorId] = useWatch({ control, name: ['kind', 'sponsorId'] });
  const [text, setText] = useState('');
  const [chosen, setChosen] = useState(() => startingProduct(view));
  const q = useDebounce(text.trim(), PRODUCT_SEARCH_DEBOUNCE_MS);
  const isChoosing =
    kind === AnnouncementKind.product && sponsorId !== '' && !field.value;
  const search = useSearchAnnouncementProductsQuery(
    isChoosing ? { q, sponsorId, limit: PRODUCT_SEARCH_LIMIT } : skipToken,
  );
  const { onChange } = field;

  const sponsorSeen = useRef(sponsorId);
  useEffect(() => {
    if (sponsorSeen.current === sponsorId) return;
    sponsorSeen.current = sponsorId;
    onChange('');
  }, [sponsorId, onChange]);

  const rows = isChoosing ? (search.data ?? []).map(toProductRow) : [];
  const isEmpty = isChoosing && search.isSuccess && !search.isFetching;

  return {
    chosen: field.value && chosen?.id === field.value ? chosen : null,
    change: () => onChange(''),
    needsSponsor: sponsorId === '',
    inputRef: field.ref,
    onBlur: field.onBlur,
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
    emptyText:
      isEmpty && rows.length === 0
        ? q
          ? copy.productNoMatch
          : copy.productNone
        : null,
    error: fieldState.error?.message,
  };
}

export type ProductPicker = ReturnType<typeof useProductPicker>;
