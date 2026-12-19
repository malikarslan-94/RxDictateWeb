import { useState } from 'react';

import { Action } from '@/constants/roles';
import type { AnnouncementAudience } from '@/contract';
import { useCan } from '@/hooks/useCan';

/**
 * "See who" beside the audience count: the people the audience being edited
 * reaches now, by name. Only for whoever may read people
 * (`announcement.people.read`), and only once there is someone to list.
 */
export function useAudienceList(audience: AnnouncementAudience, users: number) {
  const canSeePeople = useCan(Action['announcement.people.read']);
  const [isOpen, setIsOpen] = useState(false);

  return {
    canOpen: canSeePeople && users > 0,
    isOpen: canSeePeople && isOpen,
    /** The audience as last counted, so the list and the count agree. */
    audience,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
}

export type AudienceList = ReturnType<typeof useAudienceList>;
