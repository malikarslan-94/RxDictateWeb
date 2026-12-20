import { drugStatusSchema, PROVINCE_LABELS } from '@/contract';
import type {
  AnnouncementAllowance,
  AnnouncementAllowanceView,
  CompanyView,
  CreateCompanyBody,
  DrugView,
} from '@/contract';
import { commonCopy } from '@/constants/copy';
import { formatMonth } from '@/utils/date';
import { toE164 } from '@/utils/phone';

import { adminCopy } from './copy';
import type { AllowanceInput, CompanyInput } from './schemas';
import type { CatalogRow } from './types';

const allowanceCopy = adminCopy.company.allowance;

const limitText = (limit: number | null) =>
  limit === null ? allowanceCopy.noLimit : String(limit);

/** The allowance as the company page lists it, with this month's use. */
export function allowanceRows(allowance: AnnouncementAllowanceView) {
  return [
    { label: allowanceCopy.posts, value: limitText(allowance.postsPerMonth) },
    { label: allowanceCopy.people, value: limitText(allowance.peoplePerPost) },
    {
      label: allowanceCopy.used(formatMonth(allowance.month)),
      value: String(allowance.usedThisMonth),
    },
  ];
}

export function toAllowanceForm(
  allowance: AnnouncementAllowanceView,
): AllowanceInput {
  return {
    postsPerMonth: allowance.postsPerMonth?.toString() ?? '',
    peoplePerPost: allowance.peoplePerPost?.toString() ?? '',
  };
}

/** Blank is no limit. */
export function toAllowanceBody(values: AllowanceInput): AnnouncementAllowance {
  const limitOf = (value: string) =>
    value.trim() === '' ? null : Number(value);
  return {
    postsPerMonth: limitOf(values.postsPerMonth),
    peoplePerPost: limitOf(values.peoplePerPost),
  };
}

export const EMPTY_COMPANY: CompanyInput = {
  name: '',
  secpRegNo: '',
  drapLicenceNo: '',
  address: '',
  province: '',
  city: '',
  contactPhone: '',
  adminName: '',
  adminPhone: '',
};

export function toCompanyForm(company: CompanyView): CompanyInput {
  return {
    ...EMPTY_COMPANY,
    name: company.name,
    secpRegNo: company.secpRegNo,
    drapLicenceNo: company.drapLicenceNo,
    address: company.address,
    province: company.province ?? '',
    city: company.city ?? '',
    contactPhone: company.contactPhone ?? '',
  };
}

/** What the form says about the company itself; empty means none. */
export function toCompanyBody(
  values: CompanyInput,
): Omit<CreateCompanyBody, 'admin'> {
  return {
    name: values.name.trim(),
    secpRegNo: values.secpRegNo.trim(),
    drapLicenceNo: values.drapLicenceNo.trim(),
    address: values.address.trim(),
    province: values.province || null,
    city: values.city.trim() || null,
    contactPhone: toE164(values.contactPhone),
  };
}

/** A new company, with the person who runs it. */
export function toNewCompanyBody(values: CompanyInput): CreateCompanyBody {
  return {
    ...toCompanyBody(values),
    admin: {
      phone: toE164(values.adminPhone) ?? '',
      name: values.adminName.trim(),
    },
  };
}

/** "Lahore, Punjab", or what there is of it. */
export function placeOf(company: CompanyView): string {
  return [company.city, company.province && PROVINCE_LABELS[company.province]]
    .filter(Boolean)
    .join(', ');
}

const catalogCopy = adminCopy.catalog;

/** A national row as the Medicines table shows it. */
export function toCatalogRow(drug: DrugView): CatalogRow {
  const isActive = drug.status !== drugStatusSchema.enum.discontinued;
  return {
    id: drug.id,
    title: [drug.brand, drug.strength].filter(Boolean).join(' '),
    composition: drug.generic,
    form: commonCopy.medicineForms[drug.form],
    company: drug.company,
    registrationNo: drug.drapRegNo ?? '',
    source: catalogCopy.sources[drug.source],
    status: isActive
      ? catalogCopy.statuses.active
      : catalogCopy.statuses.discontinued,
    isActive,
  };
}
