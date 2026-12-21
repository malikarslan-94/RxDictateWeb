import type { ReactNode } from 'react';

import { Icon } from '@/ui';
import type { IconName } from '@/ui';

export type PageHeaderProps = {
  /** The page's own icon, the same one its menu line shows. */
  icon: IconName;
  title: string;
  /** The line under the title: a count, the date and the clinic. */
  meta?: ReactNode;
  /** Right-aligned: a search, the bell, an "Add" button. */
  actions?: ReactNode;
};

/**
 * The top of every page: a white card with the page's icon, its title and a
 * line under it, and the page's actions on the right, or under the title in a
 * narrow window.
 */
export function PageHeader({ icon, title, meta, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-4 rounded-card border border-border bg-surface px-5 py-4 md:px-6 md:py-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-icon-tile text-primary-strong">
        <Icon name={icon} className="size-6" />
      </span>
      {/* Keeps its width: when the actions have no room beside it, they go under. */}
      <div className="min-w-0 grow basis-60">
        <h1 className="text-screen-title">{title}</h1>
        {meta ? (
          <p className="mt-1 text-meta text-ink-secondary">{meta}</p>
        ) : null}
      </div>
      {actions ? (
        // Under the title on a phone, across the card; beside it, on the right.
        <div className="flex min-w-0 grow flex-wrap items-center gap-3 md:ml-auto md:grow-0">
          {actions}
        </div>
      ) : null}
    </header>
  );
}
