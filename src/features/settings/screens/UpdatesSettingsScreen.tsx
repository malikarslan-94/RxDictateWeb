import { SponsoredSettingCard } from '@/features/announcements';

import { SettingsLayout } from '../components/SettingsLayout';
import { settingsCopy } from '../copy';

/** Whether sponsored seminars, events and product news show. */
export function UpdatesSettingsScreen() {
  return (
    <SettingsLayout title={settingsCopy.sections.updates}>
      <SponsoredSettingCard />
    </SettingsLayout>
  );
}
