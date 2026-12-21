import {
  FormChoiceChips,
  FormInput,
  FormSelect,
  FormTextarea,
} from '@/components';
import { Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { EditorForm } from '../types';
import { ImageField } from './ImageField';
import { ProductField } from './ProductField';

const copy = announcementsCopy.editor;
const BODY_ROWS = 5;

export type EditorContentSectionProps = { form: EditorForm };

/** What it says: its kind, words, image, link, button and sponsor. */
export function EditorContentSection({ form }: EditorContentSectionProps) {
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-section">{copy.content}</h2>
      <FormChoiceChips
        control={form.control}
        name="kind"
        label={copy.kind}
        options={form.kindOptions}
      />
      <FormInput control={form.control} name="title" label={copy.title} />
      <FormTextarea
        control={form.control}
        name="body"
        label={copy.body}
        rows={BODY_ROWS}
      />
      <ImageField image={form.image} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          control={form.control}
          name="link"
          label={copy.link}
          placeholder={copy.linkPlaceholder}
        />
        <FormSelect
          control={form.control}
          name="cta"
          label={copy.cta}
          options={form.ctaOptions}
        />
      </div>
      {form.sponsorOptions ? (
        <FormSelect
          control={form.control}
          name="sponsorId"
          label={copy.sponsor}
          options={form.sponsorOptions}
          placeholder={form.sponsorPlaceholder}
        />
      ) : null}
      {form.isProduct ? <ProductField product={form.product} /> : null}
    </Card>
  );
}
