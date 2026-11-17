import { PageHeader, Pager, StateMessage } from '@/components';
import {
  Banner,
  Button,
  Icon,
  StatusChip,
  Table,
  TableHead,
  Td,
  Th,
  TextLink,
  Tr,
} from '@/ui';

import { OwnRegistrationsDialog } from '../components/OwnRegistrationsDialog';
import { companyCopy } from '../copy';
import { useCompanyAnnouncements } from '../hooks/useCompanyAnnouncements';

const copy = companyCopy.announcements;

/** The company's own announcements: where each stands, and how it's doing. */
export function CompanyAnnouncementsScreen() {
  const page = useCompanyAnnouncements();

  return (
    <div className="flex flex-col gap-6 px-8 py-8">
      <PageHeader
        icon="bell"
        title={copy.title}
        meta={copy.meta}
        actions={
          <Button
            label={copy.add}
            icon={<Icon name="plus" className="size-4" />}
            onClick={page.create}
          />
        }
      />
      {page.allowance ? <Banner tone="info">{page.allowance}</Banner> : null}
      {page.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.columns.title}</Th>
            <Th>{copy.columns.kind}</Th>
            <Th>{copy.columns.dates}</Th>
            <Th>{copy.columns.status}</Th>
            <Th>{copy.columns.shows}</Th>
            <Th>{copy.columns.clicks}</Th>
            <Th>{copy.columns.registrations}</Th>
          </TableHead>
          <tbody>
            {page.rows.map((row) => (
              <Tr key={row.id} onClick={row.open}>
                <Td className="font-bold">{row.title}</Td>
                <Td>{row.kind}</Td>
                <Td>{row.dates}</Td>
                <Td>
                  <StatusChip label={row.status.label} tone={row.status.tone} />
                </Td>
                <Td>{row.shows}</Td>
                <Td>{row.clicks}</Td>
                <Td>
                  {row.isDated ? (
                    <TextLink
                      label={row.registrations}
                      onClick={row.showRegistrations}
                    />
                  ) : null}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <StateMessage
          isLoading={page.isLoading}
          error={page.error}
          onRetry={page.retry}
          empty={copy.empty}
        />
      )}
      <Pager
        showing={page.showing}
        canGoBack={page.canGoBack}
        canGoOn={page.canGoOn}
        onPrevious={page.previous}
        onNext={page.next}
      />
      {page.registrationsOf ? (
        <OwnRegistrationsDialog
          announcementId={page.registrationsOf.id}
          title={page.registrationsOf.title}
          onClose={page.closeRegistrations}
        />
      ) : null}
    </div>
  );
}
