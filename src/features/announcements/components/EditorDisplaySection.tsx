import { FormChoiceChips, FormDateInput, FormInput } from '@/components';
import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { AnnouncementFormState } from '../hooks/useAnnouncementForm';

const copy = announcementsCopy.editor;

export type EditorDisplaySectionProps = { form: AnnouncementFormState };

/** Where it shows, from when until when, and how often. */
export function EditorDisplaySection({ form }: EditorDisplaySectionProps) {
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-section">{copy.display}</h2>
      <FormChoiceChips
        control={form.control}
        name="placements"
        label={copy.placements}
        options={form.placementOptions}
        multiple
      />
      <div className="grid grid-cols-2 gap-4">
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
      </div>
    </Card>
  );
}
