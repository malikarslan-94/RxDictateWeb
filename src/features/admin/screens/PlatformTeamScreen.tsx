import { PageHeader } from '@/components';
import { OrganisationTeamSection } from '@/features/team';

import { adminCopy } from '../copy';

/** RxDictate's own staff. */
export function PlatformTeamScreen() {
  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="users"
        title={adminCopy.team.title}
        meta={adminCopy.team.meta}
      />
      <div className="max-w-4xl">
        <OrganisationTeamSection />
      </div>
    </div>
  );
}
