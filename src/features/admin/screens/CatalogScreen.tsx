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

import { adminCopy } from '../copy';
import { useCatalog } from '../hooks/useCatalog';

const copy = adminCopy.catalog;

/** The national medicine list: what every doctor's suggestions come from. */
export function CatalogScreen() {
  const page = useCatalog();

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="pill"
        title={copy.title}
        meta={copy.meta}
        actions={
          page.canLoad ? (
            <Button
              label={copy.load}
              icon={<Icon name="upload" className="size-4" />}
              onClick={page.openLoad}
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
            <Th>{copy.columns.brand}</Th>
            <Th>{copy.columns.form}</Th>
            <Th>{copy.columns.company}</Th>
            <Th>{copy.columns.registrationNo}</Th>
            <Th>{copy.columns.source}</Th>
            <Th>{copy.statusLabel}</Th>
          </TableHead>
          <tbody>
            {page.rows.map((row) => (
              <Tr key={row.id}>
                <Td>
                  <p className="font-bold">{row.title}</p>
                  <p className="text-meta text-ink-secondary">
                    {row.composition}
                  </p>
                </Td>
                <Td>{row.form}</Td>
                <Td>{row.company}</Td>
                <Td>{row.registrationNo}</Td>
                <Td>{row.source}</Td>
                <Td>
                  <StatusChip
                    label={row.status}
                    tone={row.isActive ? 'ready' : 'neutral'}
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
    </div>
  );
}
