import {
  PROVINCE_LABELS,
  SPECIALTY_LABELS,
  companyAnnouncementPayloadSchema,
} from '@/contract';
import type {
  AnnouncementAllowanceView,
  CompanyAnnouncementPayload,
  SubmissionAnnouncement,
} from '@/contract';
import { formatMonth, formatPrintDate } from '@/utils/date';

import { AnnouncementKind } from './constants';
import { announcementsCopy } from './copy';
import { companyPayloadToForm } from './companyFormValues';
import { toPreview } from './formValues';
import type { PreviewItem } from './types';
import { productNameOf } from './utils';

const copy = announcementsCopy.request;

/** A company's announcement as a reviewer reads it: the preview, and what it would like. */
export type RequestSummary = {
  preview: PreviewItem;
  rows: RequestRow[];
};

type RequestRow = { key: string; label: string; value: string };

/** A submission's payload, if it reads as a company's announcement. */
export function readCompanyPayload(
  payload: Record<string, unknown>,
): CompanyAnnouncementPayload | null {
  const parsed = companyAnnouncementPayloadSchema.safeParse(payload);
  return parsed.success ? parsed.data : null;
}

const audienceOf = (audience: CompanyAnnouncementPayload['audience']) => {
  const parts = [
    audience.roles.map((role) => announcementsCopy.roles[role]).join(', '),
    audience.specialties
      .map((specialty) => SPECIALTY_LABELS[specialty])
      .join(', '),
    audience.provinces.map((province) => PROVINCE_LABELS[province]).join(', '),
    audience.cities.join(', '),
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : copy.everyone;
};

export function toRequestSummary(
  payload: CompanyAnnouncementPayload,
  sponsorName: string,
  announcement: SubmissionAnnouncement | null,
): RequestSummary {
  const form = companyPayloadToForm(payload, '');
  const isProduct = payload.kind === AnnouncementKind.product;
  const productName = isProduct
    ? productNameOf(announcement?.product ?? null)
    : null;
  const rows: (RequestRow | null)[] = [
    {
      key: 'dates',
      label: copy.dates,
      value: announcementsCopy.list.window(
        formatPrintDate(payload.showFrom),
        formatPrintDate(payload.showUntil),
      ),
    },
    {
      key: 'audience',
      label: copy.audience,
      value: audienceOf(payload.audience),
    },
    isProduct
      ? {
          key: 'medicine',
          label: copy.medicine,
          value: productName ?? announcementsCopy.editor.productGone,
        }
      : null,
    payload.link
      ? { key: 'link', label: copy.link, value: payload.link }
      : null,
  ];
  return {
    preview: toPreview(form, {
      sponsorName,
      imageUrl: announcement?.image?.url ?? null,
      productName,
    }),
    rows: rows.filter((row): row is RequestRow => row !== null),
  };
}

/** "4 posts a month, up to 300 people each, 1 used in November 2026", or no limit. */
export function allowanceLine(allowance: AnnouncementAllowanceView): string {
  if (allowance.postsPerMonth === null && allowance.peoplePerPost === null) {
    return copy.noLimit;
  }
  return copy.allowanceLine({
    posts: allowance.postsPerMonth,
    people: allowance.peoplePerPost,
    used: allowance.usedThisMonth,
    month: formatMonth(allowance.month),
  });
}
