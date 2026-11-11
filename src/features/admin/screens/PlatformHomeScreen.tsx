import { Navigate } from 'react-router';

import { PageHeader } from '@/components';

import { adminCopy } from '../copy';
import { usePlatformHome } from '../hooks/usePlatformHome';

/** `/platform`: the first page this role has, or a word that there's none yet. */
export function PlatformHomeScreen() {
  const home = usePlatformHome();
  if (home.start) return <Navigate to={home.start} replace />;
  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="users"
        title={adminCopy.home.title}
        meta={adminCopy.home.body}
      />
    </div>
  );
}
