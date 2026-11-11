import type {
  CompanyProductView,
  DrugView,
  UpdateProductBody,
} from '@/contract';
import { medicineFormSchema } from '@/contract';

import type { ProductInput, ProductValues } from './schemas';

/** The fields a change may touch, in the order a form shows them. */
const CHANGEABLE = [
  'brand',
  'composition',
  'strength',
  'form',
  'pack',
] as const;

export const EMPTY_PRODUCT: ProductInput = {
  brand: '',
  composition: '',
  strength: '',
  form: medicineFormSchema.enum.tab,
  pack: '',
  registrationNo: '',
};

export function toProductForm(product: CompanyProductView): ProductInput {
  return {
    brand: product.brand,
    composition: product.composition,
    strength: product.strength,
    form: product.form,
    pack: product.pack,
    registrationNo: product.registrationNo ?? '',
  };
}

/** A live catalog row in the form's shape: the catalog calls the composition `generic`. */
export function drugToProductForm(drug: DrugView): ProductInput {
  return {
    brand: drug.brand,
    composition: drug.generic,
    strength: drug.strength,
    form: drug.form,
    pack: drug.pack,
    registrationNo: drug.drapRegNo ?? '',
  };
}

/** A payload sent before, laid over a starting point, for correcting it. */
export function payloadToProductForm(
  payload: Record<string, unknown>,
  base: ProductInput,
): ProductInput {
  const text = (key: string, fallback: string) =>
    typeof payload[key] === 'string' ? (payload[key] as string) : fallback;
  const form = medicineFormSchema.safeParse(payload.form);
  return {
    brand: text('brand', base.brand),
    composition: text('composition', base.composition),
    strength: text('strength', base.strength),
    form: form.success ? form.data : base.form,
    pack: text('pack', base.pack),
    registrationNo: text('registrationNo', base.registrationNo),
  };
}

/** Only what differs from the product as it is; null when nothing does. */
export function changesFrom(
  before: ProductInput,
  after: ProductValues,
): UpdateProductBody | null {
  const changed = CHANGEABLE.filter((key) => after[key] !== before[key]);
  if (changed.length === 0) return null;
  return Object.fromEntries(changed.map((key) => [key, after[key]]));
}
