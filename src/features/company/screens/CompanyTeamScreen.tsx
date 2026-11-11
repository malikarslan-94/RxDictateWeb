import { PageHeader } from '@/components';
import { OrganisationTeamSection } from '@/features/team';

import { companyCopy } from '../copy';

/** The company's own staff. */
export function CompanyTeamScreen() {
  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="users"
        title={companyCopy.team.title}
        meta={companyCopy.team.meta}
      />
      <div className="max-w-4xl">
        <OrganisationTeamSection />
      </div>
    </div>
  );
}
