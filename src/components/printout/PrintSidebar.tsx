import type { ReactNode } from 'react';

import { PrintPart } from '@/constants/paper';
import { printCopy } from '@/constants/printCopy';
import type { PrintoutPage } from '@/types/printout';

type BlockProps = { part: PrintPart; title: string; children: ReactNode };

function Block({ part, title, children }: BlockProps) {
  return (
    <section data-print-part={part} className="mb-4">
      <h3 className="mb-1 text-print-label text-paper-accent uppercase">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** The left column: what was found, what to test, when to come back. */
export function PrintSidebar({ page }: { page: PrintoutPage }) {
  const { printout } = page;
  const sections = printCopy.sections;
  return (
    <aside
      data-print-column
      className="w-print-sidebar shrink-0 border-r border-paper-line py-4 pr-4"
    >
      {printout.vitals.length > 0 ? (
        <Block part={PrintPart.vitals} title={printCopy.vitalsTitle}>
          {printout.vitals.map((vital) => (
            <p key={vital.key} data-print-line className="text-print-small">
              {vital.label} {vital.value}
            </p>
          ))}
        </Block>
      ) : null}
      {printout.diagnosis.length > 0 ? (
        <Block part={PrintPart.diagnosis} title={sections.diagnosis}>
          {printout.diagnosis.map((line, index) => (
            <p
              key={line}
              data-print-line
              className={
                page.before.diagnosis + index === 0
                  ? 'text-print-strong'
                  : 'text-print-small'
              }
            >
              {line}
            </p>
          ))}
        </Block>
      ) : null}
      {printout.complaints.length > 0 ? (
        <Block part={PrintPart.complaints} title={sections.complaints}>
          {printout.complaints.map((line) => (
            <p key={line} data-print-line className="text-print-small">
              {line}
            </p>
          ))}
        </Block>
      ) : null}
      {printout.investigations.length > 0 ? (
        <Block part={PrintPart.investigations} title={sections.investigations}>
          {printout.investigations.map((line) => (
            <p
              key={line}
              data-print-line
              className="flex gap-1.5 text-print-small"
            >
              <span className="mt-0.5 inline-block size-2 shrink-0 border border-paper-ink" />
              {line}
            </p>
          ))}
        </Block>
      ) : null}
      {printout.followUp ? (
        <Block part={PrintPart.followUp} title={sections.followUp}>
          <div data-print-line>
            <p className="text-print-strong">{printout.followUp.date}</p>
            {printout.followUp.note ? (
              <p className="text-print-small">{printout.followUp.note}</p>
            ) : null}
          </div>
        </Block>
      ) : null}
    </aside>
  );
}
