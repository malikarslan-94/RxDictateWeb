/** An A4 sheet in millimetres: the printed page, its preview and its PDF. */
export const A4_MM = { width: 210, height: 297 } as const;

/** Millimetres to CSS pixels at the browser's 96 dpi. */
export const PX_PER_MM = 96 / 25.4;

/**
 * The parts of a printout that may carry on to another page, line by line.
 * Everything else on the page is the same on each one.
 */
export const PrintPart = {
  vitals: 'vitals',
  diagnosis: 'diagnosis',
  complaints: 'complaints',
  investigations: 'investigations',
  followUp: 'followUp',
  medicines: 'medicines',
  avoid: 'avoid',
  eatMore: 'eatMore',
  advice: 'advice',
} as const;
export type PrintPart = (typeof PrintPart)[keyof typeof PrintPart];
