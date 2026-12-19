import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  DATED_KINDS,
  PROVINCES,
  PROVINCE_LABELS,
  SPECIALTIES,
  SPECIALTY_LABELS,
} from '@/contract';
import type {
  CompanyAnnouncementPayload,
  CreateCompanyAnnouncementBody,
  SubmissionAnnouncement,
} from '@/contract';
import { useInView } from '@/hooks/useInView';
import { messageFor, toApiError } from '@/lib/api';

import {
  companyPayloadToForm,
  emptyCompanyForm,
  toCompanyPayload,
} from '../companyFormValues';
import {
  AnnouncementCta,
  AnnouncementKind,
  AudienceRole,
  UNDATED_CTAS,
} from '../constants';
import { announcementsCopy } from '../copy';
import { toPreview } from '../formValues';
import { announcementFormSchema } from '../schemas';
import type { EditorForm } from '../types';
import { optionsOf } from '../utils';
import { useAnnouncementImage } from './useAnnouncementImage';
import { useAudienceReach } from './useAudienceReach';
import { useProductPicker } from './useProductPicker';

const copy = announcementsCopy;

export type CompanyAnnouncementFormOptions = {
  companyId: string;
  companyName: string;
  /** What it sent before, when correcting it. */
  initial: CompanyAnnouncementPayload | null;
  /** The medicine and image that names, as the server shows them. */
  announcement: SubmissionAnnouncement | null;
  /** Sends it; throws what the server said, for the form to show. */
  onSend: (payload: CreateCompanyAnnouncementBody) => Promise<unknown>;
};

/**
 * A company's own announcement, sent for review: what it says, and the dates
 * and audience it would like. The company is the sponsor; RxDictate chooses
 * where it shows and publishes it.
 */
export function useCompanyAnnouncementForm({
  companyId,
  companyName,
  initial,
  announcement,
  onSend,
}: CompanyAnnouncementFormOptions) {
  const [failure, setFailure] = useState<string | null>(null);
  const sendRow = useInView<HTMLDivElement>();
  const { control, handleSubmit, setValue, watch, formState } = useForm({
    resolver: zodResolver(announcementFormSchema),
    defaultValues: initial
      ? companyPayloadToForm(initial, companyId)
      : emptyCompanyForm(companyId),
  });
  const values = watch();
  const isDated = DATED_KINDS.includes(values.kind);
  const isProduct = values.kind === AnnouncementKind.product;
  const image = useAnnouncementImage({
    imageKey: values.imageKey,
    saved: initial
      ? { imageKey: initial.imageKey, image: announcement?.image ?? null }
      : null,
    onKey: (key) => setValue('imageKey', key, { shouldDirty: true }),
  });
  const reach = useAudienceReach(control, null);
  const product = useProductPicker(
    control,
    announcement?.product ?? null,
    true,
  );

  const form: EditorForm = {
    control,
    image,
    product,
    isProduct,
    kindOptions: optionsOf(Object.values(AnnouncementKind), copy.kinds),
    ctaOptions: optionsOf(
      isDated ? Object.values(AnnouncementCta) : UNDATED_CTAS,
      copy.ctas,
    ),
    sponsorOptions: null,
    sponsorPlaceholder: companyName,
    placementOptions: null,
    roleOptions: optionsOf(Object.values(AudienceRole), copy.roles),
    specialtyOptions: optionsOf(SPECIALTIES, SPECIALTY_LABELS),
    provinceOptions: optionsOf(PROVINCES, PROVINCE_LABELS),
    reach: reach.line,
    audienceList: null,
    pickedOutNote: null,
  };

  return {
    form,
    isDated,
    failure,
    watchSendRow: sendRow.observe,
    isSendFloating: formState.isDirty && !sendRow.isInView,
    isSending: formState.isSubmitting,
    preview: toPreview(values, {
      sponsorName: companyName,
      imageUrl: image.previewUrl,
      productName: isProduct ? (product.chosen?.name ?? null) : null,
    }),
    submit: handleSubmit(async (typed) => {
      try {
        await onSend(toCompanyPayload(typed));
        setFailure(null);
      } catch (error) {
        setFailure(messageFor(toApiError(error)));
      }
    }),
  };
}
