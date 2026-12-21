import { Routes } from '@/constants/routes';
import type { IconName } from '@/ui';

export type SettingsSection = {
  key:
    | 'profile'
    | 'locations'
    | 'team'
    | 'medicines'
    | 'patientAccess'
    | 'voice'
    | 'security'
    | 'printing'
    | 'updates';
  icon: IconName;
  path: string;
};

/**
 * Settings' menu, in order, under three headings: what's yours, what's the
 * clinic's, and what belongs to this computer.
 */
export const SETTINGS_GROUPS: readonly {
  key: 'you' | 'clinic' | 'computer';
  sections: readonly SettingsSection[];
}[] = [
  {
    key: 'you',
    sections: [
      { key: 'profile', icon: 'user', path: Routes.settingsProfile },
      { key: 'security', icon: 'shield', path: Routes.settingsSecurity },
      { key: 'updates', icon: 'bell', path: Routes.settingsUpdates },
    ],
  },
  {
    key: 'clinic',
    sections: [
      { key: 'locations', icon: 'mapPin', path: Routes.settingsLocations },
      { key: 'team', icon: 'users', path: Routes.settingsTeam },
      { key: 'medicines', icon: 'pill', path: Routes.settingsMedicines },
      {
        key: 'patientAccess',
        icon: 'share',
        path: Routes.settingsPatientAccess,
      },
    ],
  },
  {
    key: 'computer',
    sections: [
      { key: 'voice', icon: 'mic', path: Routes.settingsVoice },
      { key: 'printing', icon: 'printer', path: Routes.settingsPrinting },
    ],
  },
];

/** How long dictation audio is kept after approval, in days. */
export const AUDIO_RETENTION_CHOICES = [7, 30, 90] as const;

/** Ties the Save button in a dialog's footer to the form above it. */
export const LOCATION_FORM_ID = 'location-form';
