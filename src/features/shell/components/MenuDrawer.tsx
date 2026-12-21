import type { ReactNode } from 'react';

import { Hotkeys } from '@/constants/keys';
import { useHotkey } from '@/hooks/useHotkey';

import { shellCopy } from '../copy';

/** The menu over the page on a phone. A tap beside it or Esc closes it. */
export function MenuDrawer({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  useHotkey(Hotkeys.closeMenu, onClose);
  return (
    <div className="fixed inset-0 z-40 flex">
      <button
        type="button"
        aria-label={shellCopy.closeMenu}
        className="absolute inset-0 bg-scrim"
        onClick={onClose}
      />
      <div className="relative h-full max-w-full animate-menu-in">
        {children}
      </div>
    </div>
  );
}
