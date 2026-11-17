import { Button, Dialog, SearchInput, Spinner } from '@/ui';

import { AudienceRole } from '../constants';
import { announcementsCopy } from '../copy';
import { usePeopleSearch } from '../hooks/usePeopleSearch';
import type { PersonRow } from '../types';
import { PickList } from './PickList';

const copy = announcementsCopy.person;

export type ChooseDoctorDialogProps = {
  onChoose: (person: PersonRow) => void;
  onClose: () => void;
};

/** Finds one doctor by name or phone, to see their announcements. */
export function ChooseDoctorDialog({
  onChoose,
  onClose,
}: ChooseDoctorDialogProps) {
  const search = usePeopleSearch(AudienceRole.doctor);
  const rows = search.rows.map((row) => ({
    ...row,
    choose: () => onChoose(row),
  }));

  return (
    <Dialog
      title={copy.chooseTitle}
      description={copy.chooseHint}
      onClose={onClose}
      actions={
        <Button label={copy.cancel} variant="secondary" onClick={onClose} />
      }
    >
      <SearchInput
        autoFocus
        value={search.text}
        onChange={(event) => search.setText(event.target.value)}
        placeholder={announcementsCopy.people.search}
        aria-label={copy.choose}
      />
      {search.isSearching ? (
        <div className="flex justify-center py-3 text-primary">
          <Spinner className="size-4" />
        </div>
      ) : null}
      <PickList rows={rows} />
      {search.emptyText ? (
        <p className="mt-2 text-meta text-ink-secondary">{search.emptyText}</p>
      ) : null}
    </Dialog>
  );
}
