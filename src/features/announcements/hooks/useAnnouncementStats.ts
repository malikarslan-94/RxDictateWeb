import { useGetAnnouncementStatsQuery } from '../api';
import { announcementsCopy } from '../copy';

const copy = announcementsCopy.stats;

/** An announcement's totals, as tiles. Never who. */
export function useAnnouncementStats(id: string) {
  const stats = useGetAnnouncementStatsQuery(id);
  const data = stats.data;
  if (!data) return [];
  return [
    { key: 'shows', label: copy.shows, value: data.shows },
    { key: 'clicks', label: copy.clicks, value: data.clicks },
    { key: 'dismissals', label: copy.dismissals, value: data.dismissals },
    { key: 'reminders', label: copy.reminders, value: data.reminders },
    {
      key: 'registrations',
      label: copy.registrations,
      value: data.registrations,
    },
  ];
}
