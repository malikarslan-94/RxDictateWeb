import { PROVINCE_LABELS } from '@/contract';
import type { CompanyView, CreateCompanyBody } from '@/contract';
import { toE164 } from '@/utils/phone';

import type { CompanyInput } from './schemas';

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
