import { HotkeyLabel } from '@/constants/keys';
import { AnnouncementCard } from '@/features/announcements';
import {
  Avatar,
  BrandMark,
  Button,
  Icon,
  IconButton,
  Kbd,
  Wordmark,
} from '@/ui';
import { cx } from '@/utils/classes';

import { shellCopy } from '../copy';
import type { Shell } from '../hooks/useShell';
import { LocationSwitcher } from './LocationSwitcher';
import { NavItem } from './NavItem';

export type SidebarProps = {
  shell: Shell;
  /** Over the page on a phone: always the whole menu, with a close button. */
  drawer?: boolean;
};

/**
 * The menu down the left of every signed-in page. Beside the consult page and
 * Settings it folds to a rail of icons, since those have a list of their own,
 * and so it does in a window too narrow for it.
 */
export function Sidebar({ shell, drawer = false }: SidebarProps) {
  const compact = !drawer && shell.isCompact;
  // Ctrl K opens the doctor's picker from anywhere, so the button says so.
  const action = shell.canPrescribe
    ? {
        label: shellCopy.nav.newPrescription,
        onClick: shell.startPrescription,
        hotkey: HotkeyLabel.search,
      }
    : shell.canAddPatient
      ? { label: shellCopy.addPatient, onClick: shell.addPatient, hotkey: null }
      : null;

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
              {shell.clinicName}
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

      {compact || !shell.worksAtLocation ? null : (
        <LocationSwitcher shell={shell} />
      )}

      {action && compact ? (
        <IconButton icon="plus" label={action.label} onClick={action.onClick} />
      ) : null}
      {action && !compact ? (
        <Button
          label={action.label}
          icon={<Icon name="plus" className="size-4" />}
          trailing={action.hotkey ? <Kbd keys={action.hotkey} inverse /> : null}
          fullWidth
          onClick={action.onClick}
        />
      ) : null}

      {/* Scrolls by itself when the window is too short for the whole menu. The
          margin leaves room for focus rings and the rail's badges. */}
      <nav
        aria-label={shellCopy.nav.label}
        className="relative -m-1 flex min-h-0 flex-col gap-4 overflow-y-auto p-1"
      >
        {shell.navSections.map((section) => (
          <div key={section.key} className="flex flex-col gap-1">
            {section.group && !compact ? (
              <p className="px-4 pt-1 text-group text-ink-secondary uppercase">
                {shellCopy.groups[section.group]}
              </p>
            ) : null}
            <ul className="flex flex-col gap-1">
              {section.entries.map((entry) => (
                <NavItem
                  key={entry.key}
                  entry={entry}
                  compact={compact}
                  badge={shell.badges[entry.key]}
                  count={shell.counts[entry.key]}
                  onNavigate={shell.closeMenu}
                />
              ))}
            </ul>
          </div>
        ))}
        {compact || shell.soon.length === 0 ? null : (
          <div className="flex flex-col gap-1">
            <p className="px-4 text-group text-ink-secondary uppercase">
              {shellCopy.comingSoon}
            </p>
            <ul className="flex flex-col gap-1">
              {shell.soon.map((entry) => (
                <NavItem key={entry.key} entry={entry} soon />
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Never on the rail: it has no room, and the consult is no place for news. */}
      {compact ? null : (
        <div className="mt-auto">
          <AnnouncementCard />
        </div>
      )}

      <div
        className={cx(
          'flex items-center gap-2 border-t border-border pt-4',
          compact && 'mt-auto',
          compact ? 'w-full flex-col' : '',
        )}
      >
        <button
          type="button"
          onClick={shell.openProfile}
          aria-label={shell.profileLabel}
          title={shell.profileLabel}
          className={cx(
            'flex min-w-0 items-center gap-3 rounded-full text-left transition-colors hover:bg-primary-tint',
            compact ? 'p-0.5' : 'flex-1 py-1 pr-3 pl-1',
          )}
        >
          <Avatar name={shell.userName} tone="warm" />
          {compact ? null : (
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body font-bold">
                {shell.userName}
              </span>
              <span className="block text-meta text-ink-secondary">
                {shell.roleLabel}
              </span>
            </span>
          )}
        </button>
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
