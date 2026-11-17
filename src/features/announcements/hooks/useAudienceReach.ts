import { useWatch } from 'react-hook-form';
import type { Control } from 'react-hook-form';

import type { AnnouncementAudience, AnnouncementView } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';

import { useCountAudienceQuery } from '../api';
import { AUDIENCE_COUNT_DEBOUNCE_MS } from '../constants';
import { announcementsCopy } from '../copy';
import { toAudience } from '../formValues';
import type { AnnouncementForm } from '../schemas';

const copy = announcementsCopy.editor;

/** How many people the audience being edited reaches now, counted as it changes. */
export function useAudienceReach(
  control: Control<AnnouncementForm, unknown, AnnouncementForm>,
  view: AnnouncementView | null,
) {
  const [roles, specialties, provinces, cities, userIds] = useWatch({
    control,
    name: ['roles', 'specialties', 'provinces', 'cities', 'userIds'],
  });
  // A string, so a render that changes nothing doesn't restart the wait.
  const settled = useDebounce(
    JSON.stringify(
      toAudience({ roles, specialties, provinces, cities, userIds }, view),
    ),
    AUDIENCE_COUNT_DEBOUNCE_MS,
  );
  const audience = JSON.parse(settled) as AnnouncementAudience;
  const count = useCountAudienceQuery({ audience });

  if (count.isFetching) return copy.counting;
  return count.data ? copy.reach(count.data.users) : null;
}
