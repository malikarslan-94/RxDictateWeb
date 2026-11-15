import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';

import { announcementPath } from '@/constants/routes';
import {
  DATED_KINDS,
  PROVINCES,
  PROVINCE_LABELS,
  SPECIALTIES,
  SPECIALTY_LABELS,
} from '@/contract';
import type { AnnouncementView } from '@/contract';
import { useListCompaniesQuery } from '@/features/admin';
import { useInView } from '@/hooks/useInView';
import { messageFor, toApiError } from '@/lib/api';

import {
  useCreateAnnouncementMutation,
  useUpdateAnnouncementMutation,
} from '../api';
import {
  AnnouncementCta,
  AnnouncementKind,
  AudienceRole,
  Placement,
  SPONSOR_PAGE_SIZE,
} from '../constants';
import { announcementsCopy } from '../copy';
import {
  emptyAnnouncementForm,
  toAnnouncementBody,
  toAnnouncementForm,
  toPreview,
} from '../formValues';
import { announcementFormSchema } from '../schemas';
import { useAnnouncementImage } from './useAnnouncementImage';
import { useAudienceReach } from './useAudienceReach';
import { useProductPicker } from './useProductPicker';

const copy = announcementsCopy;
const UNDATED_CTAS = [AnnouncementCta.learnMore, AnnouncementCta.none];

const optionsOf = <V extends string>(
  values: readonly V[],
  labels: Record<V, string>,
) => values.map((value) => ({ value, label: labels[value] }));

/** Writing an announcement: a new draft, or changes to one already made. */
export function useAnnouncementForm(view: AnnouncementView | null) {
  const navigate = useNavigate();
  const [create, creating] = useCreateAnnouncementMutation();
  const [update, updating] = useUpdateAnnouncementMutation();
  const [failure, setFailure] = useState<string | null>(null);
  const saveRow = useInView<HTMLDivElement>();
  const companies = useListCompaniesQuery({
    q: '',
    page: 1,
    limit: SPONSOR_PAGE_SIZE,
  });
  const { control, handleSubmit, setValue, reset, watch, formState } = useForm({
    resolver: zodResolver(announcementFormSchema),
    defaultValues: view ? toAnnouncementForm(view) : emptyAnnouncementForm(),
  });
  const values = watch();
  const kind = values.kind;
  const imageKey = values.imageKey;
  const isDated = DATED_KINDS.includes(kind);
  const isProduct = kind === AnnouncementKind.product;
  const image = useAnnouncementImage({
    imageKey,
    view,
    onKey: (key) => setValue('imageKey', key, { shouldDirty: true }),
  });
  const reach = useAudienceReach(control, view);
  const product = useProductPicker(control, view);
  const companyList = companies.data?.items ?? [];
  const sponsor = companyList.find(
    (company) => company.id === values.sponsorId,
  );

  return {
    control,
    image,
    reach,
    failure,
    isDated,
    isDirty: formState.isDirty,
    watchSaveRow: saveRow.observe,
    isSaveFloating: formState.isDirty && !saveRow.isInView,
    isSaving: creating.isLoading || updating.isLoading,
    saveLabel: view ? copy.editor.saveChanges : copy.editor.save,
    isProduct,
    product,
    kindOptions: optionsOf(Object.values(AnnouncementKind), copy.kinds),
    ctaOptions: optionsOf(
      isDated ? Object.values(AnnouncementCta) : UNDATED_CTAS,
      copy.ctas,
    ),
    // A product always has a sponsor: the company whose medicine it is.
    sponsorOptions: [
      ...(isProduct ? [] : [{ value: '', label: copy.editor.noSponsor }]),
      ...companyList.map((company) => ({
        value: company.id,
        label: company.name,
      })),
    ],
    sponsorPlaceholder: isProduct
      ? copy.editor.chooseSponsor
      : copy.editor.noSponsor,
    placementOptions: optionsOf(Object.values(Placement), copy.placements),
    roleOptions: optionsOf(Object.values(AudienceRole), copy.roles),
    specialtyOptions: optionsOf(SPECIALTIES, SPECIALTY_LABELS),
    provinceOptions: optionsOf(PROVINCES, PROVINCE_LABELS),
    pickedOutNote: view
      ? (() => {
          const count =
            view.audience.organisationIds.length + view.audience.userIds.length;
          return count > 0 ? copy.editor.pickedOut(count) : null;
        })()
      : null,
    preview: toPreview(values, {
      sponsorName: sponsor?.name ?? view?.sponsor?.name ?? null,
      imageUrl: image.previewUrl,
      productName: isProduct ? (product.chosen?.name ?? null) : null,
    }),
    submit: handleSubmit(async (typed) => {
      const body = toAnnouncementBody(typed, view);
      const result = view
        ? await update({ id: view.id, body })
        : await create(body);
      if ('error' in result) {
        setFailure(messageFor(toApiError(result.error)));
        return;
      }
      setFailure(null);
      if (view) reset(toAnnouncementForm(result.data));
      else navigate(announcementPath(result.data.id), { replace: true });
    }),
  };
}

export type AnnouncementFormState = ReturnType<typeof useAnnouncementForm>;
