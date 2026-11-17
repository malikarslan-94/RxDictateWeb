import { Button, Card } from '@/ui';

import { adminCopy } from '../copy';
import type { CompanyPage } from '../hooks/useCompanyPage';

const copy = adminCopy.company.allowance;

export type AllowanceCardProps = { page: CompanyPage };

/** A company's announcement allowance and this month's use, with its announcements a click away. */
export function AllowanceCard({ page }: AllowanceCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-section">{copy.title}</h2>
        <p className="text-meta text-ink-secondary">{copy.hint}</p>
      </div>
      <dl className="grid grid-cols-3 gap-4">
        {page.allowance.map((row) => (
          <div key={row.label}>
            <dt className="text-meta text-ink-secondary">{row.label}</dt>
            <dd className="text-body">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap justify-end gap-3">
        {page.openAnnouncements ? (
          <Button
            label={copy.announcements}
            variant="secondary"
            size="small"
            onClick={page.openAnnouncements}
          />
        ) : null}
        {page.canUpdate ? (
          <Button
            label={copy.change}
            variant="secondary"
            size="small"
            onClick={page.openAllowance}
          />
        ) : null}
      </div>
    </Card>
  );
}
