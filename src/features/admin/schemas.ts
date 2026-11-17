import { z } from 'zod';

import { commonCopy } from '@/constants/copy';
import { PROVINCES, announcementAllowanceSchema } from '@/contract';
import { toE164 } from '@/utils/phone';

import { adminCopy } from './copy';

const errors = adminCopy.form.errors;
const limits = announcementAllowanceSchema.shape;

/** Blank for no limit, or a number the contract's limit takes. */
const limitField = (limit: z.ZodType) =>
  z
    .string()
    .trim()
    .refine(
      (value) => value === '' || limit.safeParse(Number(value)).success,
      adminCopy.allowanceForm.invalid,
    );

/** A company's announcement allowance, as RxDictate types it. */
export const allowanceSchema = z.object({
  postsPerMonth: limitField(limits.postsPerMonth),
  peoplePerPost: limitField(limits.peoplePerPost),
});

export type AllowanceInput = z.input<typeof allowanceSchema>;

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
