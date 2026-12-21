import { Button, Icon, IconButton } from '@/ui';

import { patientsCopy } from '../copy';
import type { PatientPanelState } from '../hooks/usePatientPanel';

const copy = patientsCopy.panel;

/** The doctor's buttons in the panel: a new prescription, History and Reports. */
export function DoctorPanelActions({ panel }: { panel: PatientPanelState }) {
  return (
    <div className="flex items-center gap-2">
      <div className="min-w-0 flex-1">
        <Button
          label={copy.newPrescription}
          fullWidth
          // The card is narrower under the wide breakpoint: the label keeps the room.
          icon={<Icon name="mic" className="hidden size-4 wide:block" />}
          onClick={panel.newPrescription}
        />
      </div>
      <IconButton
        icon="history"
        label={copy.history}
        tone="outline"
        onClick={panel.openTimeline}
      />
      <IconButton
        icon="flask"
        label={copy.reports}
        tone="outline"
        onClick={panel.openReports}
      />
    </div>
  );
}
