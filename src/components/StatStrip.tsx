import { Fragment } from 'react';

import { cx } from '@/utils/classes';

export type StatTone = 'default' | 'warning' | 'primary';

export type StatItem = {
  key: string;
  value: number;
  label: string;
  /** The status colour the number is drawn in, if any. */
  tone: StatTone;
  /** A line under the number: "4 to go", "Longest wait 18 min". */
  hint?: string;
};

/** One stretch of the progress bar, in the order the day moves. */
export type StatProgressPart = {
  key: string;
  value: number;
  tone: 'ready' | 'draft' | 'waiting';
};

export type StatStripProps = {
  items: readonly StatItem[];
  /** The day so far, as one bar under the numbers. Hidden when it's empty. */
  progress?: {
    label: string;
    summary: string;
    parts: readonly StatProgressPart[];
  };
};

const NUMBER_TONE: Record<StatTone, string> = {
  default: '',
  warning: 'text-warning-strong',
  primary: 'text-primary-strong',
};

const PART_TONE: Record<StatProgressPart['tone'], string> = {
  ready: 'bg-success',
  draft: 'bg-disabled',
  waiting: 'bg-warning',
};

/** The day's numbers side by side in one card, and how far the day has got. */
export function StatStrip({ items, progress }: StatStripProps) {
  const total = progress?.parts.reduce((sum, part) => sum + part.value, 0) ?? 0;

  return (
    <section className="rounded-card border border-border bg-surface px-5 py-5 sm:px-6">
      {/* Two by two on a phone, one row from there up. */}
      <div className="grid grid-cols-2 gap-y-4 sm:flex">
        {items.map((item, index) => (
          <Fragment key={item.key}>
            {index > 0 ? (
              <span
                aria-hidden
                className="mx-6 hidden w-px bg-border sm:block"
              />
            ) : null}
            <div className="min-w-0 flex-1">
              <p
                className={cx(
                  'flex items-center gap-2 text-body text-ink-secondary',
                  item.tone === 'warning' && 'text-warning-strong',
                )}
              >
                {item.tone === 'warning' ? (
                  <span
                    aria-hidden
                    className="size-2 rounded-full bg-warning"
                  />
                ) : null}
                {item.label}
              </p>
              <p className={cx('text-screen-title', NUMBER_TONE[item.tone])}>
                {item.value}
              </p>
              {item.hint ? (
                <p className="text-meta text-ink-secondary">{item.hint}</p>
              ) : null}
            </div>
          </Fragment>
        ))}
      </div>
      {progress && total > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
          <p className="text-meta text-ink-secondary">{progress.label}</p>
          <div className="flex h-2 min-w-24 flex-1 overflow-hidden rounded-full bg-neutral-soft">
            {progress.parts.map((part) =>
              part.value > 0 ? (
                <span
                  key={part.key}
                  className={PART_TONE[part.tone]}
                  style={{ width: `${(part.value / total) * 100}%` }}
                />
              ) : null,
            )}
          </div>
          <p className="text-meta">{progress.summary}</p>
        </div>
      ) : null}
    </section>
  );
}
