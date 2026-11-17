import { IconButton, SearchInput, Spinner } from '@/ui';

import { announcementsCopy } from '../copy';
import type { PeoplePicker } from '../hooks/usePeoplePicker';
import { PickList } from './PickList';

const copy = announcementsCopy.people;

export type PeopleFieldProps = { people: PeoplePicker };

/** Doctors chosen by name: only they see it, within the rules above. */
export function PeopleField({ people }: PeopleFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
        <p className="text-label">{copy.label}</p>
        <p className="text-meta text-ink-secondary">{copy.hint}</p>
      </div>
      {people.chosen.length > 0 ? (
        <ul className="flex flex-col divide-y divide-border rounded-card border border-border">
          {people.chosen.map((person) => (
            <li key={person.id} className="flex items-center gap-3 px-4 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-body font-bold">{person.name}</p>
                {person.detail ? (
                  <p className="truncate text-meta text-ink-secondary">
                    {person.detail}
                  </p>
                ) : null}
              </div>
              <IconButton
                icon="close"
                size="small"
                tone="danger"
                label={copy.remove(person.name)}
                onClick={person.remove}
              />
            </li>
          ))}
        </ul>
      ) : null}
      {people.isFull ? (
        <p className="text-meta text-ink-secondary">{copy.full}</p>
      ) : (
        <div>
          <SearchInput
            value={people.text}
            onChange={(event) => people.setText(event.target.value)}
            placeholder={copy.search}
            aria-label={copy.label}
          />
          {people.isSearching ? (
            <div className="flex justify-center py-3 text-primary">
              <Spinner className="size-4" />
            </div>
          ) : null}
          <PickList rows={people.results} />
          {people.emptyText ? (
            <p className="mt-2 text-meta text-ink-secondary">
              {people.emptyText}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
