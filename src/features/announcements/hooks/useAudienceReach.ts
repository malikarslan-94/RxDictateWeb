import { useWatch } from 'react-hook-form';
import type { Control } from 'react-hook-form';

import type { AnnouncementAudience, AnnouncementView } from '@/contract';
import { useDebounce } from '@/hooks/useDebounce';

import { useCountAudienceQuery } from '../api';
import { AUDIENCE_COUNT_DEBOUNCE_MS } from '../constants';
import { toAudience } from '../formValues';
import type { AnnouncementForm } from '../schemas';

/**
 * How many people the audience being edited reaches now, counted as it
 * changes, and the audience as counted. useAudienceSummary words it.
 */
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

  return {
    audience,
    /** Null before the first answer. */
    users: count.data?.users ?? null,
    isCounting: count.isFetching,
  };
}
