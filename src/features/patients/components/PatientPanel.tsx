import type { PatientView } from '@/contract';
import { PatientAccessCard } from '@/features/portal';
import { Avatar, IconButton, StatusChip } from '@/ui';

import { patientsCopy } from '../copy';
import { usePatientPanel } from '../hooks/usePatientPanel';
import { AssistantPanelActions } from './AssistantPanelActions';
import { DoctorPanelActions } from './DoctorPanelActions';
import { PanelClinicalSummary } from './PanelClinicalSummary';
import { PanelPrescriptions } from './PanelPrescriptions';

const copy = patientsCopy.panel;

export type PatientPanelProps = {
  patient: PatientView;
  onClose: () => void;
};

/**
 * One patient in a card beside the table: who, what to watch for, what they
 * take now, and what this role can do for them. Under the laptop width there's
 * no room beside the table, so it slides over the page from the right.
 */
export function PatientPanel({ patient, onClose }: PatientPanelProps) {
  const panel = usePatientPanel(patient);
  return (
    <aside className="fixed inset-y-0 right-0 z-40 flex w-full max-w-96 flex-col overflow-y-auto bg-surface shadow-menu xl:static xl:z-auto xl:w-80 xl:max-w-none xl:shrink-0 xl:self-start xl:overflow-hidden xl:rounded-card xl:border xl:border-border xl:shadow-none wide:w-96">
      <div className="flex flex-col gap-4 border-b border-border px-6 py-5">
        <div className="flex items-start gap-3">
          <Avatar name={panel.name} size="lg" />
          <div className="min-w-0 flex-1">
            <h2 className="text-title">{panel.name}</h2>
            <p className="text-meta text-ink-secondary">{panel.line}</p>
            {panel.phone ? (
              <p className="text-meta text-ink-secondary">{panel.phone}</p>
            ) : null}
          </div>
          <IconButton
            icon="close"
            label={copy.close}
            tone="plain"
            onClick={onClose}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {panel.allergy ? (
            <StatusChip
              label={copy.allergy(panel.allergy)}
              tone="overdue"
              icon="alert"
            />
          ) : null}
          {panel.noKnownAllergies ? (
            <StatusChip label={copy.noKnownAllergies} tone="neutral" />
          ) : null}
          {panel.conditions.map((condition) => (
            <StatusChip key={condition} label={condition} tone="neutral" />
          ))}
          {panel.visitor ? (
            <StatusChip label={panel.visitor.label} tone={panel.visitor.tone} />
          ) : null}
        </div>
        {panel.isDoctor ? (
          <DoctorPanelActions panel={panel} />
        ) : (
          <AssistantPanelActions panel={panel} />
        )}
      </div>
      <PanelClinicalSummary panel={panel} />
      {panel.isDoctor ? <PanelPrescriptions panel={panel} /> : null}
      <div className="px-6 py-5">
        <PatientAccessCard patientId={patient.id} />
      </div>
    </aside>
  );
}
