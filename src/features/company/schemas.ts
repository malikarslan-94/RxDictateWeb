import { z } from 'zod';

import { medicineFormSchema } from '@/contract';

import { companyCopy } from './copy';

const copy = companyCopy.form;

const registrationNoField = z
  .string()
  .trim()
  .min(1, copy.registrationNoRequired)
  .max(60);

/**
 * A product as a company types it. A new one names its registration number;
 * a change can't, because that's what the product is.
 */
export const productSchema = (withRegistrationNo: boolean) =>
  z.object({
    brand: z.string().trim().min(1, copy.brandRequired).max(200),
    composition: z.string().trim().max(500),
    strength: z.string().trim().max(60),
    form: medicineFormSchema,
    pack: z.string().trim().max(60),
    registrationNo: withRegistrationNo
      ? registrationNoField
      : z.string().trim().max(60),
  });

export type ProductInput = z.input<ReturnType<typeof productSchema>>;
export type ProductValues = z.output<ReturnType<typeof productSchema>>;

export const claimSchema = z.object({ registrationNo: registrationNoField });
