import { FormDateInput, FormInput, FormTimeInput } from '@/components';
import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { AnnouncementFormState } from '../hooks/useAnnouncementForm';

const copy = announcementsCopy.editor;

export type EditorEventSectionProps = { form: AnnouncementFormState };

/** A seminar or an event's day, times, and where it happens. */
export function EditorEventSection({ form }: EditorEventSectionProps) {
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-section">{copy.event}</h2>
      <div className="grid grid-cols-3 gap-4">
        <FormDateInput
          control={form.control}
          name="eventDate"
          label={copy.startsDate}
        />
        <FormTimeInput
          control={form.control}
          name="startsTime"
          label={copy.startsTime}
        />
        <FormTimeInput
          control={form.control}
          name="endsTime"
          label={copy.endsTime}
        />
      </div>
      <FormInput
        control={form.control}
        name="place"
        label={copy.place}
        hint={copy.placeOrOnline}
      />
      <FormInput
        control={form.control}
        name="onlineUrl"
        label={copy.onlineUrl}
        placeholder={copy.linkPlaceholder}
      />
    </Card>
  );
}
