import { listCatalogQuerySchema, organisationStatusSchema } from '@/contract';

/** "All" in the status filter. */
export const ALL_STATUSES = 'all';
export const COMPANY_STATUS_FILTERS = [
  ALL_STATUSES,
  ...organisationStatusSchema.options,
] as const;
export type CompanyStatusFilter = (typeof COMPANY_STATUS_FILTERS)[number];

export const COMPANIES_PAGE_SIZE = 20;
export const COMPANY_SEARCH_DEBOUNCE_MS = 250;

/** Ties the Save button in a dialog's footer to the form above it. */
export const COMPANY_FORM_ID = 'company-form';
export const ALLOWANCE_FORM_ID = 'allowance-form';

/** The national list's status filter: "All", then the two a row can be. */
export const CATALOG_STATUS_FILTERS = [
  ALL_STATUSES,
  ...listCatalogQuerySchema.shape.status.unwrap().options,
] as const;
export type CatalogStatusFilter = (typeof CATALOG_STATUS_FILTERS)[number];

export const CATALOG_PAGE_SIZE = 20;
export const CATALOG_SEARCH_DEBOUNCE_MS = 250;
