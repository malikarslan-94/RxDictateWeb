import type { ReactNode } from 'react';

import { FormChoiceChips, FormInput } from '@/components';
import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { EditorForm } from '../types';

const copy = announcementsCopy.editor;

export type EditorAudienceSectionProps = {
  form: EditorForm;
  /** Under the rules: the console's doctors chosen by name. */
  children?: ReactNode;
};

/** Who sees it, and how many people that is now. */
export function EditorAudienceSection({
  form,
  children,
}: EditorAudienceSectionProps) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-section">{copy.audience}</h2>
          <p className="text-meta text-ink-secondary">{copy.audienceHint}</p>
        </div>
        {form.reach ? (
          <p className="shrink-0 text-body font-bold text-primary-strong">
            {form.reach}
          </p>
        ) : null}
      </div>
      <FormChoiceChips
        control={form.control}
        name="roles"
        label={copy.roles}
        options={form.roleOptions}
        multiple
      />
      <FormChoiceChips
        control={form.control}
        name="specialties"
        label={copy.specialties}
        options={form.specialtyOptions}
        multiple
      />
      <FormChoiceChips
        control={form.control}
        name="provinces"
        label={copy.provinces}
        options={form.provinceOptions}
        multiple
      />
      <FormInput
        control={form.control}
        name="cities"
        label={copy.cities}
        hint={copy.citiesHint}
      />
      {children}
      {form.pickedOutNote ? (
        <p className="text-meta text-ink-secondary">{form.pickedOutNote}</p>
      ) : null}
    </Card>
  );
}
