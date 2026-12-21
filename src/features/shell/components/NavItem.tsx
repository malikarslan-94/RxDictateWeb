import { NavLink } from 'react-router';

import { Icon } from '@/ui';
import { cx } from '@/utils/classes';

import type { NavEntry } from '../constants';
import { shellCopy } from '../copy';

export type NavItemProps = {
  entry: NavEntry;
  /** Icon only: the rail beside the consult page and Settings, or in a narrow window. */
  compact?: boolean;
  /** Not built yet: muted, and never shown as the current page. */
  soon?: boolean;
  /** How many new things wait there, e.g. new reports. Nothing at zero. */
  badge?: number;
  /** A quiet number, e.g. patients waiting today. Nothing at zero or on the rail. */
  count?: number;
  /** Also on a click: the phone's menu closes, even on the page it is on. */
  onNavigate?: () => void;
};

/** One line of the menu. */
export function NavItem({
  entry,
  compact = false,
  soon = false,
  badge = 0,
  count = 0,
  onNavigate,
}: NavItemProps) {
  const name = shellCopy.nav[entry.key];
  const label =
    badge > 0
      ? shellCopy.withCount(name, badge)
      : count > 0
        ? shellCopy.withWaiting(name, count)
        : name;
  const hasLabel = compact || badge > 0 || count > 0;
  return (
    <li>
      <NavLink
        to={entry.path}
        onClick={onNavigate}
        title={compact ? label : undefined}
        aria-label={hasLabel ? label : undefined}
        className={({ isActive }) =>
          cx(
            'relative flex items-center gap-3 rounded-md text-body font-bold transition-colors',
            compact ? 'size-11 justify-center' : 'px-4 py-2.5',
            isActive && !soon
              ? 'bg-primary-tint text-primary-strong'
              : 'hover:bg-neutral-soft',
            soon && 'text-ink-secondary',
          )
        }
      >
        {({ isActive }) => (
          <>
            <Icon name={entry.icon} className="size-5 shrink-0" />
            {compact ? null : <span className="flex-1">{name}</span>}
            {count > 0 && badge === 0 && !compact ? (
              <span
                aria-hidden
                className={cx(
                  'flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-meta font-bold',
                  isActive && !soon
                    ? 'bg-surface text-primary-strong'
                    : 'bg-neutral-soft text-ink-secondary',
                )}
              >
                {count}
              </span>
            ) : null}
            {badge > 0 ? (
              <span
                aria-hidden
                className={cx(
                  'flex h-5 min-w-5 items-center justify-center rounded-full bg-badge px-1.5 text-chip text-ink-on-primary',
                  compact && 'absolute -top-0.5 -right-0.5',
                )}
              >
                {badge}
              </span>
            ) : null}
          </>
        )}
      </NavLink>
    </li>
  );
}
