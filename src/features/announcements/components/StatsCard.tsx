import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import { useAnnouncementStats } from '../hooks/useAnnouncementStats';

const copy = announcementsCopy.stats;

export type StatsCardProps = { announcementId: string };

/** How it's doing: totals only. */
export function StatsCard({ announcementId }: StatsCardProps) {
  const tiles = useAnnouncementStats(announcementId);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-section">{copy.title}</h2>
        <p className="text-meta text-ink-secondary">{copy.note}</p>
      </div>
      <dl className="grid grid-cols-3 gap-4">
        {tiles.map((tile) => (
          <div key={tile.key} className="flex flex-col">
            <dt className="text-meta text-ink-secondary">{tile.label}</dt>
            <dd className="text-title">{tile.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
