import { useLayoutEffect, useRef, useState } from 'react';

import { A4_MM, PX_PER_MM } from '@/constants/paper';
import type { PrintOptions, Printout } from '@/types/printout';

import { PrintMeasure } from './PrintMeasure';
import { PrintPage } from './PrintPage';
import { usePrintoutPages } from './usePrintoutPages';

export type PrintPreviewProps = {
  printout: Printout;
  options: PrintOptions;
};

/**
 * The pages as they will print, one under the other, scaled to fit the width
 * they're given. Each keeps its real A4 size inside, so the preview is exactly
 * the paper.
 */
export function PrintPreview({ printout, options }: PrintPreviewProps) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const { measureRef, pages } = usePrintoutPages(printout, options);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const fit = () =>
      setScale(Math.min(1, element.clientWidth / (A4_MM.width * PX_PER_MM)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="flex w-full flex-col gap-4 overflow-hidden">
      <PrintMeasure printout={printout} options={options} ref={measureRef} />
      {pages.map((page) => (
        <div
          key={page.number}
          className="overflow-hidden"
          style={{ height: A4_MM.height * PX_PER_MM * scale }}
        >
          <div
            className="origin-top-left"
            style={{ transform: `scale(${scale})` }}
          >
            <PrintPage page={page} options={options} />
          </div>
        </div>
      ))}
    </div>
  );
}
