import type { MetaLines } from '../types';

export type AnnouncementMetaProps = { item: MetaLines };

/**
 * The small print above an announcement: its kind, who sponsors it (always
 * said, never hidden), the product it is about, and when and where.
 */
export function AnnouncementMeta({ item }: AnnouncementMetaProps) {
  const lines = [item.kindLabel, item.sponsorLine, item.productName].filter(
    Boolean,
  );
  const place = [item.when, item.where].filter(Boolean);

  return (
    <div className="flex flex-col gap-1">
      <p className="text-group text-ink-secondary uppercase">
        {lines.join(' · ')}
      </p>
      {place.length > 0 ? (
        <p className="text-meta font-bold text-ink">{place.join(' · ')}</p>
      ) : null}
    </div>
  );
}
