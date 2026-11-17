import type {
  CompanyAnnouncementPayload,
  CreateCompanyAnnouncementBody,
} from '@/contract';

import {
  contentToForm,
  emptyAnnouncementForm,
  toAnnouncementBody,
} from './formValues';
import type { AnnouncementForm } from './schemas';

/**
 * A company's own announcement, in the editor's form. The company is always
 * the sponsor; the slots, priority and cap stay at their defaults, because
 * RxDictate chooses them and they're never sent.
 */
export function emptyCompanyForm(
  companyId: string,
  today: Date = new Date(),
): AnnouncementForm {
  return { ...emptyAnnouncementForm(today), sponsorId: companyId };
}

/** What a company sent, back in the form, to correct it. */
export function companyPayloadToForm(
  payload: CompanyAnnouncementPayload,
  companyId: string,
): AnnouncementForm {
  return { ...emptyCompanyForm(companyId), ...contentToForm(payload) };
}

/**
 * What a company sends: what it says, and the dates and audience it would
 * like. Nothing else, since the server refuses any other field.
 */
export function toCompanyPayload(
  form: AnnouncementForm,
): CreateCompanyAnnouncementBody {
  const body = toAnnouncementBody({ ...form, userIds: [] }, null);
  return {
    kind: body.kind,
    title: body.title,
    body: body.body,
    imageKey: body.imageKey,
    link: body.link,
    cta: body.cta,
    event: body.event,
    drugId: body.drugId,
    showFrom: body.showFrom,
    showUntil: body.showUntil,
    audience: {
      roles: body.audience.roles,
      specialties: body.audience.specialties,
      provinces: body.audience.provinces,
      cities: body.audience.cities,
    },
  };
}
