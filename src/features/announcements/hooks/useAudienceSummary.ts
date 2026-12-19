import { useState } from 'react';
import type { Control } from 'react-hook-form';

import { Action } from '@/constants/roles';
import type { AnnouncementView } from '@/contract';
import { useCan } from '@/hooks/useCan';

import { useListAudiencePeopleQuery } from '../api';
import { describeAudience, namesLine } from '../audienceValues';
import { AUDIENCE_PREVIEW_SIZE } from '../constants';
import { announcementsCopy } from '../copy';
import type { AnnouncementForm } from '../schemas';
import { useAudienceReach } from './useAudienceReach';

const copy = announcementsCopy.audienceSummary;

/**
 * The box at the top of "Who sees it": how many people the audience being
 * edited reaches now, and who. Whoever may read people
 * (`announcement.people.read`) gets the first names and the whole list;
 * anyone else, a company included, the count and the audience in words.
 */
export function useAudienceSummary(
  control: Control<AnnouncementForm, unknown, AnnouncementForm>,
  view: AnnouncementView | null,
) {
  const reach = useAudienceReach(control, view);
  const canSeePeople = useCan(Action['announcement.people.read']);
  const [isListOpen, setIsListOpen] = useState(false);
  const users = reach.users ?? 0;
  const canName = canSeePeople && users > 0;
  const preview = useListAudiencePeopleQuery(
    { audience: reach.audience, page: 1, limit: AUDIENCE_PREVIEW_SIZE },
    { skip: !canName },
  );
  const names = canName
    ? (preview.data?.items ?? []).map((person) => person.name)
    : [];

  let headline: string | null = null;
  if (reach.isCounting) headline = copy.counting;
  else if (reach.users !== null) headline = copy.headline(reach.users);

  return {
    /** "4 people will see this", "Counting…", or null before the first count. */
    headline,
    /** The first names, or the audience in words when names aren't shown. */
    detail:
      names.length > 0
        ? namesLine(names, users)
        : describeAudience(reach.audience),
    /** Drawn as initials beside the headline. */
    names,
    canSeeAll: canName,
    seeAllLabel: copy.seeAll(users),
    /** The audience as last counted, so the list and the count agree. */
    audience: reach.audience,
    isListOpen: canName && isListOpen,
    openList: () => setIsListOpen(true),
    closeList: () => setIsListOpen(false),
  };
}

export type AudienceSummaryState = ReturnType<typeof useAudienceSummary>;
