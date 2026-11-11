import { z } from 'zod';

import { commonCopy } from '@/constants/copy';
import { PROVINCES } from '@/contract';
import { toE164 } from '@/utils/phone';

import { adminCopy } from './copy';

const errors = adminCopy.form.errors;

const isPhone = (value: string) => toE164(value) !== null;

/**
 * A company's details as RxDictate types them. Adding one also names the
 * person who runs it; editing doesn't.
 */
export const companySchema = (isNew: boolean) =>
  z
    .object({
      name: z.string().trim().min(1, errors.name).max(200),
      secpRegNo: z.string().trim().min(1, errors.secpRegNo).max(60),
      drapLicenceNo: z.string().trim().min(1, errors.drapLicenceNo).max(60),
      address: z.string().trim().max(500),
      province: z.enum(PROVINCES).or(z.literal('')),
      city: z.string().trim().max(80),
      contactPhone: z.string(),
      adminName: z.string().trim().max(120),
      adminPhone: z.string(),
    })
    .superRefine((values, ctx) => {
      if (values.contactPhone.trim() && !isPhone(values.contactPhone)) {
        ctx.addIssue({
          code: 'custom',
          path: ['contactPhone'],
          message: commonCopy.errors.invalidPhone,
        });
      }
      if (!isNew) return;
      if (!values.adminName) {
        ctx.addIssue({
          code: 'custom',
          path: ['adminName'],
          message: errors.adminName,
        });
      }
      if (!isPhone(values.adminPhone)) {
        ctx.addIssue({
          code: 'custom',
          path: ['adminPhone'],
          message: commonCopy.errors.invalidPhone,
        });
      }
    });

export type CompanyInput = z.input<ReturnType<typeof companySchema>>;
