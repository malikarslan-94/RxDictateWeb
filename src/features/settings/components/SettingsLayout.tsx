import type { ReactNode } from 'react';
import { NavLink } from 'react-router';

import { PageHeader } from '@/components';
import { Icon } from '@/ui';
import { cx } from '@/utils/classes';

import { SETTINGS_GROUPS } from '../constants';
import { settingsCopy } from '../copy';
import { useActiveSectionInView } from '../hooks/useActiveSectionInView';

export type SettingsLayoutProps = {
  title: string;
  /** e.g. "Add assistant" at the top right. */
  actions?: ReactNode;
  /** A column on the right on a wide window, e.g. the printout the page's fields go on. */
  aside?: ReactNode;
  children: ReactNode;
};

/**
 * Every Settings page: one card holding the menu of sections under its
 * headings, the page beside it, and the page's own column on the right if it
 * has one. The app's menu is a rail of icons here, so this reads as one
 * window rather than a second sidebar. Under 1024 the sections are a row of
 * tabs across the top of the card instead, so the page keeps the width.
 */
export function SettingsLayout({
  title,
  actions,
  aside,
  children,
}: SettingsLayoutProps) {
  const navRef = useActiveSectionInView();
  return (
    <div className="flex min-h-full flex-col gap-6 page-pad">
      <PageHeader
        icon="settings"
        title={settingsCopy.title}
        meta={title}
        actions={actions}
      />
      {/* Clip, not hide: hidden would make this the scroller and unstick the aside. */}
      <div className="flex flex-1 flex-col overflow-clip rounded-card border border-border bg-surface lg:flex-row">
        <nav
          ref={navRef}
          aria-label={settingsCopy.title}
          className="flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2 lg:w-64 lg:flex-col lg:gap-4 lg:border-r lg:border-b-0 lg:p-3"
        >
          {SETTINGS_GROUPS.map((group) => (
            <div key={group.key} className="flex gap-1 lg:flex-col">
              <p className="hidden px-3 pt-1 text-group text-ink-secondary uppercase lg:block">
                {settingsCopy.groups[group.key]}
              </p>
              <ul className="flex gap-1 lg:flex-col">
                {group.sections.map((section) => (
                  <li key={section.key}>
                    <NavLink
                      to={section.path}
                      className={({ isActive }) =>
                        cx(
                          'flex items-center gap-3 rounded-md px-3 py-2.5 text-body font-bold whitespace-nowrap transition-colors',
                          isActive
                            ? 'bg-primary-tint text-primary-strong'
                            : 'hover:bg-surface-sunken',
                        )
                      }
                    >
                      <Icon name={section.icon} className="size-5" />
                      {settingsCopy.sections[section.key]}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 items-start gap-6 bg-surface-sunken p-4 sm:p-6">
          <div className="flex max-w-4xl min-w-0 flex-1 flex-col gap-5">
            {children}
          </div>
          {aside ? (
            <aside className="sticky top-8 hidden w-panel shrink-0 flex-col gap-3 wide:flex">
              {aside}
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
