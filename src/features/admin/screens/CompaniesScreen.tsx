import { PageHeader, Pager, StateMessage } from '@/components';
import {
  Button,
  Icon,
  SearchInput,
  Segmented,
  StatusChip,
  Table,
  TableHead,
  Td,
  Th,
  Tr,
} from '@/ui';

import { CompanyFormDialog } from '../components/CompanyFormDialog';
import { adminCopy } from '../copy';
import { useCompanies } from '../hooks/useCompanies';

const copy = adminCopy.companies;

/** Every medicine company RxDictate has let in. */
export function CompaniesScreen() {
  const page = useCompanies();

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="building"
        title={copy.title}
        meta={copy.meta}
        actions={
          page.canAdd ? (
            <Button
              label={copy.add}
              icon={<Icon name="plus" className="size-4" />}
              onClick={page.openAdd}
            />
          ) : null
        }
      />
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput
          value={page.text}
          onChange={(event) => page.setText(event.target.value)}
          placeholder={copy.search}
          aria-label={copy.search}
          containerClassName="w-full sm:w-80"
        />
        <Segmented
          label={copy.statusLabel}
          options={page.statusOptions}
          value={page.status}
          onChange={page.setStatus}
        />
      </div>
      {page.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.columns.name}</Th>
            <Th>{copy.columns.city}</Th>
            <Th>{copy.columns.licence}</Th>
            <Th>{copy.columns.status}</Th>
          </TableHead>
          <tbody>
            {page.rows.map((row) => (
              <Tr key={row.id} onClick={() => page.open(row.id)}>
                <Td className="font-bold">{row.name}</Td>
                <Td>{row.place}</Td>
                <Td>{row.licence}</Td>
                <Td>
                  <StatusChip
                    label={row.status}
                    tone={row.isSuspended ? 'overdue' : 'ready'}
                  />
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
          empty={page.emptyText}
        />
      )}
      <Pager
        showing={page.showing}
        canGoBack={page.canGoBack}
        canGoOn={page.canGoOn}
        onPrevious={page.previous}
        onNext={page.next}
      />
      {page.isAdding ? (
        <CompanyFormDialog company={null} onClose={page.closeAdd} />
      ) : null}
    </div>
  );
}
