import { Avatar, Button, Icon } from '@/ui';
import { cx } from '@/utils/classes';

import type { AudienceSummaryState } from '../hooks/useAudienceSummary';

export type AudienceSummaryStripProps = { summary: AudienceSummaryState };

/** How many people it reaches now, and who: the top of "Who sees it". */
export function AudienceSummaryStrip({ summary }: AudienceSummaryStripProps) {
  if (!summary.headline) return null;

  return (
    <div className="flex items-center gap-4 rounded-md bg-primary-soft px-4 py-3">
      {summary.names.length > 0 ? (
        <div className="flex shrink-0">
          {summary.names.map((name, index) => (
            <span
              key={name}
              className={cx(
                'rounded-full ring-2 ring-surface',
                index > 0 && '-ml-2',
              )}
            >
              <Avatar name={name} size="sm" />
            </span>
          ))}
        </div>
      ) : (
        <Icon name="users" className="size-5 shrink-0 text-primary-strong" />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-body font-bold text-primary-strong">
          {summary.headline}
        </p>
        <p className="truncate text-meta text-ink-secondary">
          {summary.detail}
        </p>
      </div>
      {summary.canSeeAll ? (
        <Button
          label={summary.seeAllLabel}
          variant="secondary"
          size="small"
          onClick={summary.openList}
        />
      ) : null}
    </div>
  );
}
