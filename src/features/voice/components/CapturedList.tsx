import { Icon } from '@/ui';
import { cx } from '@/utils/classes';

import { voiceCopy } from '../copy';
import type { CapturedItem } from '../types';

const ICON = { done: 'check', pending: 'clock', failed: 'alert' } as const;

export type CapturedListProps = {
  items: CapturedItem[];
};

/**
 * "Captured so far" on the dictation panel: each line the written-up parts
 * filled, with a part still being written up or one that failed after them.
 */
export function CapturedList({ items }: CapturedListProps) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-meta font-bold">{voiceCopy.captured}</p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item.id}
            className={cx(
              'flex items-center gap-2 rounded-full px-4 py-2 text-meta',
              item.state === 'done' && 'bg-primary-tint text-ink',
              item.state === 'pending' &&
                'border border-dashed border-ink-on-primary/60',
              item.state === 'failed' && 'bg-danger-soft text-danger',
            )}
          >
            <Icon name={ICON[item.state]} className="size-4 shrink-0" />
            <span className="min-w-0 truncate">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
