/**
 * The widths the layout changes at, as media queries for code that has to
 * know (the menu). They match Tailwind's `md` and `xl`.
 */
export const MediaQuery = {
  /** A tablet or a narrow window and up: the menu beside the page, as a rail. */
  tablet: '(min-width: 48rem)',
  /** A small laptop or a tablet held sideways and up: room for a column beside a page. */
  laptop: '(min-width: 64rem)',
  /** A laptop and up: room for the whole menu beside the page. */
  desktop: '(min-width: 80rem)',
} as const;
