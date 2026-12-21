import { Avatar, Card, StatusChip } from '@/ui';

import { todayCopy } from '../copy';
import type { DueFollowUp } from '../types';

const copy = todayCopy.followUps;

export type FollowUpsCardProps = {
  items: readonly DueFollowUp[];
  /** All that are due, when there are more than the card lists. */
  total: number;
};

/** Today's side card: follow-ups due today or late that nobody has booked. */
export function FollowUpsCard({ items, total }: FollowUpsCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-section">{copy.title}</h2>
        {total > 0 ? (
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-neutral-soft px-2 text-meta font-bold text-ink-secondary">
            {total}
          </span>
        ) : null}
      </div>
      {items.length === 0 ? (
        <p className="text-meta text-ink-secondary">{copy.none}</p>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <Avatar name={item.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-body font-bold">{item.name}</p>
                <p className="truncate text-meta text-ink-secondary">
                  {item.line}
                </p>
              </div>
              <StatusChip
                label={item.isOverdue ? copy.overdue : copy.dueToday}
                tone={item.isOverdue ? 'overdue' : 'waiting'}
              />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
