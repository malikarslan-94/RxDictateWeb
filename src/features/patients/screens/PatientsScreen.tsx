import { Outlet } from 'react-router';

import { PageHeader, Pager, StateMessage } from '@/components';
import { HotkeyLabel } from '@/constants/keys';
import {
  Button,
  Icon,
  SearchInput,
  Segmented,
  Table,
  TableHead,
  Th,
} from '@/ui';
import { cx } from '@/utils/classes';

import { AddPatientDialog } from '../components/AddPatientDialog';
import { PatientPanel } from '../components/PatientPanel';
import { PatientRow } from '../components/PatientRow';
import { patientsCopy } from '../copy';
import { usePatientsPage } from '../hooks/usePatientsPage';

const copy = patientsCopy.list;

/**
 * Every patient: search, filter, page through, and open one in a card beside
 * the table. Dialogs from other features open over it at their own address.
 */
export function PatientsScreen() {
  const page = usePatientsPage();

  return (
    <div className="flex min-h-full flex-col gap-6 page-pad">
      <PageHeader
        icon="users"
        meta={page.meta}
        title={copy.title}
        actions={
          <Button
            label={copy.addPatient}
            icon={<Icon name="plus" className="size-4" />}
            onClick={page.openAdd}
          />
        }
      />
      <div className="flex items-start gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <SearchInput
              ref={page.searchRef}
              value={page.text}
              onChange={(event) => page.setText(event.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              shortcut={HotkeyLabel.focusSearch}
              containerClassName="w-full sm:w-80"
            />
            <Segmented
              label={copy.filterLabel}
              options={page.filters}
              value={page.filter}
              onChange={page.setFilter}
            />
          </div>

          {page.rows.length > 0 ? (
            <Table>
              <TableHead>
                <Th>{copy.columns.patient}</Th>
                <Th>{copy.columns.lastVisit}</Th>
                {/* A phone shows who and when; the card has the rest. */}
                <Th className="hidden sm:table-cell">
                  {copy.columns.diagnosis}
                </Th>
                <Th className="hidden w-20 sm:table-cell">
                  {copy.columns.visits}
                </Th>
                <Th
                  className={cx(page.selected && 'xl:hidden wide:table-cell')}
                />
              </TableHead>
              <tbody>
                {page.rows.map((row) => (
                  <PatientRow
                    key={row.id}
                    row={row}
                    selected={page.selected?.id === row.id}
                    compact={Boolean(page.selected)}
                    onSelect={() => page.select(row.patient)}
                  />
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

        {page.selected ? (
          // Under the laptop width the card is over the page: a tap beside it closes it.
          <button
            type="button"
            aria-label={patientsCopy.panel.close}
            className="fixed inset-0 z-30 bg-scrim xl:hidden"
            onClick={page.closePanel}
          />
        ) : null}
        {page.selected ? (
          <PatientPanel
            key={page.selected.id}
            patient={page.selected}
            onClose={page.closePanel}
          />
        ) : null}
      </div>
      {page.isAdding ? <AddPatientDialog onClose={page.closeAdd} /> : null}
      {/* A patient's history, reports or booking, opened over this page. */}
      <Outlet />
    </div>
  );
}
