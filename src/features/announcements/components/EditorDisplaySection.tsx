import { FormChoiceChips, FormDateInput, FormInput } from '@/components';
import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { EditorForm } from '../types';

const copy = announcementsCopy.editor;

export type EditorDisplaySectionProps = { form: EditorForm };

/**
 * Where it shows, from when until when, and how often. A company gives only
 * the dates it would like; RxDictate chooses the rest.
 */
export function EditorDisplaySection({ form }: EditorDisplaySectionProps) {
  const placements = form.placementOptions;

  return (
    <Card className="flex flex-col gap-4">
      {placements ? (
        <>
          <h2 className="text-section">{copy.display}</h2>
          <FormChoiceChips
            control={form.control}
            name="placements"
            label={copy.placements}
            options={placements}
            multiple
          />
        </>
      ) : (
        <div className="flex flex-col gap-1">
          <h2 className="text-section">{copy.wishedDates}</h2>
          <p className="text-meta text-ink-secondary">{copy.wishedDatesHint}</p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormDateInput
          control={form.control}
          name="showFrom"
          label={copy.showFrom}
        />
        <FormDateInput
          control={form.control}
          name="showUntil"
          label={copy.showUntil}
        />
        {placements ? (
          <>
            <FormInput
              control={form.control}
              name="priority"
              label={copy.priority}
              hint={copy.priorityHint}
              inputMode="numeric"
            />
            <FormInput
              control={form.control}
              name="maxShows"
              label={copy.maxShows}
              hint={copy.maxShowsHint}
              inputMode="numeric"
            />
          </>
        ) : null}
      </div>
    </Card>
  );
}
