import { Card, Segmented, Switch } from '@/ui';

import { announcementsCopy } from '../copy';
import { useSponsoredSetting } from '../hooks/useSponsoredSetting';

const copy = announcementsCopy.settings;

/** Whether sponsored announcements show: for this person, and for the clinic. */
export function SponsoredSettingCard() {
  const setting = useSponsoredSetting();

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-section">{copy.title}</h2>
        <p className="text-body text-ink-secondary">{copy.body}</p>
      </div>
      <div className="flex items-start justify-between gap-4 border-t border-border pt-4">
        <div>
          <p className="text-body font-bold">{copy.mine}</p>
          <p className="text-meta text-ink-secondary">
            {setting.lockNote ?? copy.mineHint}
          </p>
        </div>
        <Switch
          label={copy.mine}
          checked={setting.isOn}
          disabled={!setting.canChangeMine || setting.isSaving}
          onChange={setting.setMine}
        />
      </div>
      {setting.canSetForClinic ? (
        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <p className="text-label">{copy.clinicLabel}</p>
          <div>
            <Segmented
              label={copy.clinicLabel}
              options={setting.clinicOptions}
              value={setting.clinicChoice}
              onChange={setting.setClinicChoice}
            />
          </div>
        </div>
      ) : null}
    </Card>
  );
}
