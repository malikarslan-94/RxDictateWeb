import { PrintPart } from '@/constants/paper';
import type { Printout, PrintoutPage } from '@/types/printout';

/** One part as it stands in a column, in CSS pixels. */
export type MeasuredPart = {
  part: PrintPart;
  /** From the line above it to its own first line: the gap and its title. */
  lead: number;
  /** Each line's height, with any space above it. */
  lines: number[];
};

export type MeasuredColumn = {
  /** How much height one page has for this column's lines. */
  room: number;
  parts: MeasuredPart[];
};

/** The lines of one part a page shows: `from`, up to but not including `to`. */
type Run = { from: number; to: number };
type Runs = Partial<Record<PrintPart, Run>>;

/**
 * Fills a page, then starts the next. A line is never split, and a part that
 * carries on gets its title again. A line taller than a page has one to itself.
 */
function splitColumn({ room, parts }: MeasuredColumn): Runs[] {
  let page: Runs = {};
  let used = 0;
  const pages = [page];

  for (const { part, lead, lines } of parts) {
    lines.forEach((height, index) => {
      let needed = page[part] ? height : lead + height;
      if (used > 0 && used + needed > room) {
        page = {};
        pages.push(page);
        used = 0;
        needed = lead + height;
      }
      page[part] = { from: page[part]?.from ?? index, to: index + 1 };
      used += needed;
    });
  }
  return pages;
}

/** Everything on one page, however long: what gets measured. */
export function wholePrintout(printout: Printout): PrintoutPage {
  return {
    printout,
    number: 1,
    count: 1,
    before: { medicines: 0, diagnosis: 0 },
  };
}

/**
 * The printout as its sheets. The two columns break on their own, so a long
 * list of medicines doesn't push the follow-up off the first page.
 */
export function splitPrintout(
  printout: Printout,
  columns: MeasuredColumn[],
): PrintoutPage[] {
  const split = columns.map(splitColumn);
  const count = Math.max(1, ...split.map((pages) => pages.length));

  return Array.from({ length: count }, (_, index) => {
    const runs = split.reduce<Runs>(
      (all, pages) => ({ ...all, ...pages[index] }),
      {},
    );
    const linesOf = <Line>(part: PrintPart, all: Line[]): Line[] => {
      const run = runs[part];
      return run ? all.slice(run.from, run.to) : [];
    };

    return {
      number: index + 1,
      count,
      before: {
        medicines: runs.medicines?.from ?? 0,
        diagnosis: runs.diagnosis?.from ?? 0,
      },
      printout: {
        ...printout,
        vitals: linesOf(PrintPart.vitals, printout.vitals),
        diagnosis: linesOf(PrintPart.diagnosis, printout.diagnosis),
        complaints: linesOf(PrintPart.complaints, printout.complaints),
        investigations: linesOf(
          PrintPart.investigations,
          printout.investigations,
        ),
        followUp: runs.followUp ? printout.followUp : null,
        medicines: linesOf(PrintPart.medicines, printout.medicines),
        avoid: linesOf(PrintPart.avoid, printout.avoid),
        eatMore: linesOf(PrintPart.eatMore, printout.eatMore),
        advice: linesOf(PrintPart.advice, printout.advice),
      },
    };
  });
}
