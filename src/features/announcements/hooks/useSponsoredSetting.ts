import { settingSourceSchema } from '@/contract';
import { useSetting } from '@/features/clinic';

import { announcementsCopy } from '../copy';

const copy = announcementsCopy.settings;
const SettingSource = settingSourceSchema.enum;
const SPONSORED_KEY = 'announcements.sponsored';

/** What the clinic has decided for everyone, if anything. */
export const ClinicChoice = { each: 'each', on: 'on', off: 'off' } as const;
export type ClinicChoice = (typeof ClinicChoice)[keyof typeof ClinicChoice];

/**
 * Settings › Updates and events: whether sponsored announcements show. A
 * person decides for themselves, unless the clinic has decided for everyone.
 */
export function useSponsoredSetting() {
  const setting = useSetting(SPONSORED_KEY);
  const isClinicLock =
    setting.isLocked && setting.source === SettingSource.organisation;
  const clinicChoice: ClinicChoice = isClinicLock
    ? setting.value
      ? ClinicChoice.on
      : ClinicChoice.off
    : ClinicChoice.each;

  return {
    isOn: setting.value,
    canChangeMine: !setting.isLocked,
    setMine: (next: boolean) => setting.setMine(next),
    lockNote: setting.isLocked ? copy.lockedByClinic : null,
    canSetForClinic: setting.canSetForClinic,
    clinicOptions: [
      { value: ClinicChoice.each, label: copy.clinic.each },
      { value: ClinicChoice.on, label: copy.clinic.on },
      { value: ClinicChoice.off, label: copy.clinic.off },
    ],
    clinicChoice,
    setClinicChoice: (next: ClinicChoice) =>
      next === ClinicChoice.each
        ? setting.setForClinic(null)
        : setting.setForClinic(next === ClinicChoice.on, true),
    isSaving: setting.isSaving,
  };
}
