import type { PrintPart } from '@/constants/paper';

import type { MeasuredColumn } from './paginate';

/** What `PrintPage` marks so its lines can be measured. */
const COLUMN = '[data-print-column]';
const PART = '[data-print-part]';
const LINE = '[data-print-line]';

/** Every element whose size decides where the pages break. */
export function measuredElements(page: HTMLElement): HTMLElement[] {
  return [...page.querySelectorAll<HTMLElement>(`${COLUMN}, ${LINE}`)];
}

/**
 * The columns of a page that holds the whole printout: how much room a page
 * has, and how tall each line is. Null while the page isn't drawn, as when
 * the browser is printing.
 */
export function measurePage(page: HTMLElement): MeasuredColumn[] | null {
  // A dialog may be growing as it opens: measure the page at its own size.
  const scale = page.getBoundingClientRect().width / page.offsetWidth;
  if (!scale) return null;

  return [...page.querySelectorAll<HTMLElement>(COLUMN)].map((column) => {
    const box = column.getBoundingClientRect();
    const parts = [...column.querySelectorAll<HTMLElement>(PART)];
    const start = parts[0]?.getBoundingClientRect().top ?? box.top;
    const padding = parseFloat(getComputedStyle(column).paddingBottom);
    let above = start;

    return {
      room: (box.bottom - start) / scale - padding,
      parts: parts.map((part) => {
        const lines = [...part.querySelectorAll<HTMLElement>(LINE)].map(
          (line) => line.getBoundingClientRect(),
        );
        const top = lines[0]?.top ?? above;
        const lead = (top - above) / scale;
        above = top;
        return {
          part: part.dataset.printPart as PrintPart,
          lead,
          lines: lines.map((line) => {
            const height = (line.bottom - above) / scale;
            above = line.bottom;
            return height;
          }),
        };
      }),
    };
  });
}
