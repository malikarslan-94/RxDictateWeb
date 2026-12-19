import type { Ref } from 'react';
import { createPortal } from 'react-dom';

import type { PrintOptions, Printout } from '@/types/printout';

import { PrintMeasure } from './PrintMeasure';
import { PrintPage } from './PrintPage';
import { usePrintoutPages } from './usePrintoutPages';

export type PrintDocumentProps = {
  printout: Printout;
  options: PrintOptions;
  /** Holds the first copy's pages: what "PDF" saves. */
  pagesRef?: Ref<HTMLDivElement>;
};

/**
 * What the printer gets: every page of each copy in turn, one per sheet,
 * outside the app. Hidden on screen; on paper it's the only thing showing
 * (theme.css). Nothing hidden has a size, so the measuring is done beside it.
 */
export function PrintDocument({
  printout,
  options,
  pagesRef,
}: PrintDocumentProps) {
  const { measureRef, pages } = usePrintoutPages(printout, options);

  return createPortal(
    <>
      <PrintMeasure printout={printout} options={options} ref={measureRef} />
      <div className="print-only">
        {Array.from({ length: Math.max(1, options.copies) }, (_, index) => (
          <div key={index} ref={index === 0 ? pagesRef : undefined}>
            {pages.map((page) => (
              <div key={page.number} className="break-after-page">
                <PrintPage page={page} options={options} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </>,
    document.body,
  );
}
