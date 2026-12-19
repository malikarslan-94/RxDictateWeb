import type { Ref } from 'react';

import type { PrintOptions, Printout } from '@/types/printout';

import { PrintPage } from './PrintPage';
import { wholePrintout } from './paginate';

export type PrintMeasureProps = {
  printout: Printout;
  options: PrintOptions;
  ref: Ref<HTMLElement>;
};

/**
 * The whole printout on one page, never seen or printed: `usePrintoutPages`
 * measures it to know where each page ends.
 */
export function PrintMeasure({ printout, options, ref }: PrintMeasureProps) {
  return (
    <div
      aria-hidden
      inert
      className="invisible fixed top-0 left-0 size-0 overflow-hidden print:hidden"
    >
      <PrintPage page={wholePrintout(printout)} options={options} ref={ref} />
    </div>
  );
}
