import { PageHeader } from '@/components';
import { OrganisationTeamSection } from '@/features/team';

import { companyCopy } from '../copy';

/** The company's own staff. */
export function CompanyTeamScreen() {
  return (
    <div className="flex flex-col gap-6 page-pad">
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
