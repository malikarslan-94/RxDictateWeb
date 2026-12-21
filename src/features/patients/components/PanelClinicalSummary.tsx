import { VitalsReadings } from '@/features/vitals';
import { Icon } from '@/ui';

import { patientsCopy } from '../copy';
import type { PatientPanelState } from '../hooks/usePatientPanel';

const copy = patientsCopy.panel;

/**
 * What the panel knows from the newest approved prescription: that visit's
 * vitals and the medicines on it. Nothing shows until there is one.
 */
export function PanelClinicalSummary({ panel }: { panel: PatientPanelState }) {
  return (
    <>
      {panel.vitals && panel.vitals.readings.length > 0 ? (
        <section className="flex flex-col gap-3 border-b border-border px-6 py-5">
          <h3 className="text-group text-ink-secondary uppercase">
            {panel.vitals.title}
          </h3>
          <VitalsReadings readings={panel.vitals.readings} />
        </section>
      ) : null}
      {panel.medicines && panel.medicines.items.length > 0 ? (
        <section className="flex flex-col gap-3 border-b border-border px-6 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-group text-ink-secondary uppercase">
              {copy.currentMedicines}
            </h3>
            <p className="text-meta text-ink-secondary">
              {panel.medicines.from}
            </p>
          </div>
          <ul className="flex flex-col gap-2">
            {panel.medicines.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <Icon
                  name="pill"
                  className="size-4 shrink-0 text-primary-strong"
                />
                <span className="min-w-0 flex-1 truncate text-body font-bold">
                  {item.name}
                </span>
                <span className="rounded-xs bg-primary-tint px-2 text-meta font-bold text-primary-strong">
                  {item.dose}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
