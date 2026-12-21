import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * In a narrow window Settings' sections are one row of tabs that scrolls
 * sideways: this keeps the open one in sight.
 */
export function useActiveSectionInView() {
  const nav = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    nav.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [pathname]);
  return nav;
}
