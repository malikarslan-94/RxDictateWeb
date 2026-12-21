import { Avatar, BrandMark, IconButton, Wordmark } from '@/ui';
import { cx } from '@/utils/classes';

import { shellCopy } from '../copy';
import type { OrgShell } from '../hooks/useOrgShell';
import { NavItem } from './NavItem';

export type OrgSidebarProps = {
  shell: OrgShell;
  /** Over the page on a phone: always the whole menu, with a close button. */
  drawer?: boolean;
};

/**
 * The console's and a company's menu down the left. In a window too narrow
 * for it, a rail of icons.
 */
export function OrgSidebar({ shell, drawer = false }: OrgSidebarProps) {
  const compact = !drawer && shell.isCompact;
  return (
    <aside
      className={cx(
        'flex shrink-0 flex-col gap-6 border-r border-border bg-surface py-6',
        drawer ? 'h-full' : 'h-dvh',
        compact ? 'w-rail items-center px-2' : 'w-sidebar px-4',
      )}
    >
      <div className="flex items-center gap-3 px-2">
        <BrandMark />
        {compact ? null : (
          <div className="min-w-0">
            <p className="truncate">
              <Wordmark />
            </p>
            <p className="truncate text-meta text-ink-secondary">
              {shell.organisationName}
            </p>
          </div>
        )}
        {drawer ? (
          <IconButton
            icon="close"
            label={shellCopy.closeMenu}
            tone="plain"
            className="ml-auto"
            onClick={shell.closeMenu}
          />
        ) : null}
      </div>
      {/* Scrolls by itself when the window is too short for the whole menu. */}
      <nav
        aria-label={shellCopy.nav.label}
        className="relative -m-1 min-h-0 overflow-y-auto p-1"
      >
        <ul className="flex flex-col gap-1">
          {shell.nav.map((entry) => (
            <NavItem
              key={entry.key}
              entry={entry}
              compact={compact}
              onNavigate={shell.closeMenu}
            />
          ))}
        </ul>
      </nav>
      <div
        className={cx(
          'mt-auto flex items-center gap-2 border-t border-border pt-4',
          compact && 'w-full flex-col',
        )}
      >
        <div
          className={cx(
            'flex min-w-0 items-center gap-3',
            !compact && 'flex-1 pl-1',
          )}
          title={compact ? shell.userName : undefined}
        >
          <Avatar name={shell.userName} tone="warm" />
          {compact ? null : (
            <span className="min-w-0">
              <span className="block truncate text-body font-bold">
                {shell.userName}
              </span>
              <span className="block text-meta text-ink-secondary">
                {shell.roleLabel}
              </span>
            </span>
          )}
        </div>
        <IconButton
          icon="logOut"
          label={shellCopy.logout}
          tone="danger"
          className="bg-danger-soft"
          onClick={shell.askLogout}
        />
      </div>
    </aside>
  );
}
