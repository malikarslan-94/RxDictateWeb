import { useLayoutEffect, useRef, useState } from 'react';

import type { PrintOptions, Printout } from '@/types/printout';

import { measurePage, measuredElements } from './measurePage';
import { splitPrintout, wholePrintout } from './paginate';
import type { MeasuredColumn } from './paginate';

/**
 * The printout as the A4 pages it takes. `measureRef` goes on `PrintMeasure`,
 * which holds all of it on one page out of sight; the pages are ready before
 * the browser paints, and break again when a font arrives.
 */
export function usePrintoutPages(printout: Printout, options: PrintOptions) {
  const measureRef = useRef<HTMLElement>(null);
  const [columns, setColumns] = useState<MeasuredColumn[] | null>(null);

  useLayoutEffect(() => {
    const page = measureRef.current;
    if (!page) return;
    const measure = () => {
      const measured = measurePage(page);
      if (measured) setColumns(measured);
    };
    measure();
    const observer = new ResizeObserver(measure);
    measuredElements(page).forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [printout, options]);

  return {
    measureRef,
    pages: columns
      ? splitPrintout(printout, columns)
      : [wholePrintout(printout)],
  };
}
