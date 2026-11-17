import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';

import type { AudienceRole } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';

import { useSearchPeopleQuery } from '../api';
import {
  PEOPLE_SEARCH_DEBOUNCE_MS,
  PEOPLE_SEARCH_LIMIT,
  PEOPLE_SEARCH_MIN,
} from '../constants';
import { announcementsCopy } from '../copy';
import { toPersonRow } from '../personValues';

const copy = announcementsCopy.people;

/** Clinic members found by name or phone as it's typed, from two letters. */
export function usePeopleSearch(role?: AudienceRole) {
  const [text, setText] = useState('');
  const q = useDebounce(text.trim(), PEOPLE_SEARCH_DEBOUNCE_MS);
  const isAsking = q.length >= PEOPLE_SEARCH_MIN;
  const search = useSearchPeopleQuery(
    isAsking ? { q, role, limit: PEOPLE_SEARCH_LIMIT } : skipToken,
  );
  const rows = isAsking ? (search.data ?? []).map(toPersonRow) : [];
  const isSettled = isAsking && search.isSuccess && !search.isFetching;

  return {
    text,
    setText,
    isSearching: search.isFetching,
    rows,
    emptyText: isSettled && rows.length === 0 ? copy.noMatch : null,
  };
}
