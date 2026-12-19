import { PrintPart } from '@/constants/paper';
import { printCopy } from '@/constants/printCopy';
import type { PrintoutPage } from '@/types/printout';

export type PrintRxProps = {
  page: PrintoutPage;
  showUrdu: boolean;
};

/** "Rx", the numbered medicines with their dose lines, then the advice. */
export function PrintRx({ page, showUrdu }: PrintRxProps) {
  const { printout } = page;
  const firstNumber = page.before.medicines + 1;
  const lists = [PrintPart.avoid, PrintPart.eatMore] as const;

  return (
    <div data-print-column className="flex-1 py-4 pl-5">
      <p className="mb-3 text-print-rx text-paper-accent italic">
        {printCopy.rx}
      </p>

      {printout.medicines.length > 0 ? (
        <ol data-print-part={PrintPart.medicines}>
          {printout.medicines.map((medicine, index) => (
            <li
              key={medicine.id}
              data-print-line
              className="border-b border-paper-line py-2"
            >
              <div className="flex gap-4">
                <p className="flex-1 text-print-strong">
                  {firstNumber + index}. {medicine.title}
                </p>
                {/* A set width, so a name has the same room in any font:
                    the phone's and the server's draw figures wider or narrower. */}
                <p className="min-w-11 text-print-strong">{medicine.dose}</p>
                <p className="min-w-16 text-right text-print-strong">
                  {medicine.duration}
                </p>
              </div>
              <p className="text-print-small text-paper-muted">{medicine.en}</p>
              {showUrdu && medicine.ur ? (
                // Right-aligned in so many words: Safari puts it on the left.
                <p
                  dir="rtl"
                  lang="ur"
                  className="text-right font-urdu text-print-urdu"
                >
                  {medicine.ur}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}

      {lists.map((part) =>
        printout[part].length > 0 ? (
          <section key={part} data-print-part={part} className="mt-3">
            <h3 className="mb-0.5 text-print-label text-paper-accent uppercase">
              {printCopy.sections[part]}
            </h3>
            {printout[part].map((line) => (
              <p key={line} data-print-line className="text-print-small">
                {line}
              </p>
            ))}
          </section>
        ) : null,
      )}

      {printout.advice.length > 0 ? (
        <section data-print-part={PrintPart.advice} className="mt-3">
          <h3 className="mb-0.5 text-print-label text-paper-accent uppercase">
            {printCopy.sections.advice}
          </h3>
          <ul>
            {printout.advice.map((line) => (
              <li key={line} data-print-line className="text-print-small">
                • {line}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
