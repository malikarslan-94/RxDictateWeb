import { Outlet } from 'react-router';

import { PageHeader } from '@/components';
import { Button } from '@/ui';

import { companyCopy } from '../copy';
import { useCompanyGate } from '../hooks/useCompanyGate';

/** A company's pages, unless RxDictate has suspended it. */
export function CompanyGate() {
  const gate = useCompanyGate();
  if (!gate.isSuspended) return <Outlet />;
  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="alert"
        title={companyCopy.suspended.title}
        meta={companyCopy.suspended.body}
        actions={
          <Button
            label={companyCopy.suspended.checkAgain}
            variant="secondary"
            loading={gate.isChecking}
            onClick={() => void gate.checkAgain()}
          />
        }
      />
    </div>
  );
}
