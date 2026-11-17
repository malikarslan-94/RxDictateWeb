import { useState } from 'react';

import { Action } from '@/constants/roles';
import { useCan } from '@/hooks/useCan';

import { announcementsCopy } from '../copy';
import type { PersonRow } from '../types';

const copy = announcementsCopy.person;

/**
 * The console's list narrowed to one doctor, chosen by name or phone: what
 * they're in the audience of now, and what they've been shown. Only for
 * whoever may see people.
 */
export function usePersonFilter(onChange: () => void) {
  const canFilter = useCan(Action['announcement.people.read']);
  const [person, setPerson] = useState<PersonRow | null>(null);
  const [isChoosing, setIsChoosing] = useState(false);

  return {
    canFilter,
    userId: person?.id,
    note: person ? copy.showing(person.name) : null,
    isChoosing,
    choose: () => setIsChoosing(true),
    close: () => setIsChoosing(false),
    pick: (row: PersonRow) => {
      setPerson(row);
      setIsChoosing(false);
      onChange();
    },
    clear: () => {
      setPerson(null);
      onChange();
    },
  };
}

export type PersonFilter = ReturnType<typeof usePersonFilter>;
