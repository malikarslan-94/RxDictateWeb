import { useState } from 'react';
import { useLocation } from 'react-router';

import { MediaQuery } from '@/constants/breakpoints';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Where the menu goes for this window's width. A laptop and up: the whole
 * menu beside the page. A tablet or a narrow window: a rail of icons, so the
 * page keeps its room. A phone: a bar across the top, and the menu slides
 * over the page when asked for.
 */
export function useMenuLayout() {
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery(MediaQuery.desktop);
  const isPhone = !useMediaQuery(MediaQuery.tablet);
  // Open over the page it was opened on: going anywhere else closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);

  return {
    /** No room for the whole menu: a rail of icons. */
    isNarrow: !isDesktop,
    isPhone,
    isMenuOpen: isPhone && openOn === pathname,
    openMenu: () => setOpenOn(pathname),
    closeMenu: () => setOpenOn(null),
  };
}
