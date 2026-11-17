import { Outlet } from 'react-router';

import { LogoutDialog } from '@/features/auth';
import { Avatar, BrandMark, IconButton, Wordmark } from '@/ui';

import { shellCopy } from '../copy';
import { useOrgShell } from '../hooks/useOrgShell';
import { NavItem } from './NavItem';

/** RxDictate's console and a company's area: the menu on the left, the page beside it. */
export function OrgShell() {
  const shell = useOrgShell();

  return (
    // Only the page scrolls; the window never does, so the menu stays put.
    <div className="relative flex h-screen overflow-hidden bg-bg">
      <aside className="flex h-screen w-sidebar shrink-0 flex-col gap-6 border-r border-border bg-surface px-4 py-6">
        <div className="flex items-center gap-3 px-2">
          <BrandMark />
          <div className="min-w-0">
            <p className="truncate">
              <Wordmark />
            </p>
            <p className="truncate text-meta text-ink-secondary">
              {shell.organisationName}
            </p>
          </div>
        </div>
        {/* Scrolls by itself when the window is too short for the whole menu. */}
        <nav
          aria-label={shellCopy.nav.label}
          className="relative -m-1 min-h-0 overflow-y-auto p-1"
        >
          <ul className="flex flex-col gap-1">
            {shell.nav.map((entry) => (
              <NavItem key={entry.key} entry={entry} />
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex items-center gap-2 border-t border-border pt-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 pl-1">
            <Avatar name={shell.userName} tone="warm" />
            <span className="min-w-0">
              <span className="block truncate text-body font-bold">
                {shell.userName}
              </span>
              <span className="block text-meta text-ink-secondary">
                {shell.roleLabel}
              </span>
            </span>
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
      {/* Positioned, so nothing absolutely placed inside can stretch the window. */}
      <main className="relative min-h-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
      {shell.isLoggingOut ? <LogoutDialog onClose={shell.closeLogout} /> : null}
    </div>
  );
}
