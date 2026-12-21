import type { ReactNode } from 'react';

import { BrandMark, IconButton, Wordmark } from '@/ui';

import { shellCopy } from '../copy';

export type TopBarProps = {
  /** The clinic's or the organisation's name, under the wordmark. */
  name: string;
  onOpenMenu: () => void;
  /** Right-aligned: the menu's main action, as an icon. */
  children?: ReactNode;
};

/** On a phone, in place of the menu: a bar across the top that opens it. */
export function TopBar({ name, onOpenMenu, children }: TopBarProps) {
  return (
    <header className="flex shrink-0 items-center gap-3 border-b border-border bg-surface px-4 py-3">
      <IconButton
        icon="menu"
        label={shellCopy.openMenu}
        tone="plain"
        onClick={onOpenMenu}
      />
      <BrandMark />
      <div className="min-w-0 flex-1">
        <p className="truncate">
          <Wordmark />
        </p>
        <p className="truncate text-meta text-ink-secondary">{name}</p>
      </div>
      {children}
    </header>
  );
}
