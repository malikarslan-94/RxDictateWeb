import { useState } from 'react';
import { useController } from 'react-hook-form';
import type { Control } from 'react-hook-form';

import type { AnnouncementView } from '@/contract';

import { AudienceRole, MAX_CHOSEN_PEOPLE } from '../constants';
import { announcementsCopy } from '../copy';
import { toPersonRow } from '../personValues';
import type { AnnouncementForm } from '../schemas';
import type { PersonRow } from '../types';
import { usePeopleSearch } from './usePeopleSearch';

const copy = announcementsCopy.people;

const namesOf = (view: AnnouncementView | null) =>
  Object.fromEntries(
    (view?.people ?? []).map((person) => [person.id, toPersonRow(person)]),
  );

/**
 * The doctors an announcement names one by one. They're found by name or
 * phone; the names of those already chosen come with the announcement.
 */
export function usePeoplePicker(
  control: Control<AnnouncementForm, unknown, AnnouncementForm>,
  view: AnnouncementView | null,
) {
  const { field } = useController({ control, name: 'userIds' });
  const search = usePeopleSearch(AudienceRole.doctor);
  const [known, setKnown] = useState<Record<string, PersonRow>>(() =>
    namesOf(view),
  );
  const chosenIds = field.value;
  const { onChange } = field;

  return {
    text: search.text,
    setText: search.setText,
    isSearching: search.isSearching,
    emptyText: search.emptyText,
    isFull: chosenIds.length >= MAX_CHOSEN_PEOPLE,
    results: search.rows
      .filter((row) => !chosenIds.includes(row.id))
      .map((row) => ({
        ...row,
        choose: () => {
          setKnown((names) => ({ ...names, [row.id]: row }));
          onChange([...chosenIds, row.id]);
        },
      })),
    chosen: chosenIds.map((id) => ({
      ...(known[id] ?? { id, name: copy.gone, detail: null }),
      remove: () => onChange(chosenIds.filter((other) => other !== id)),
    })),
  };
}

export type PeoplePicker = ReturnType<typeof usePeoplePicker>;
