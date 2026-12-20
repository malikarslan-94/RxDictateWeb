import { z } from 'zod';

import {
  catalogImportSummarySchema,
  companyViewSchema,
  drugViewSchema,
} from '@/contract';
import type {
  CatalogImportBody,
  CatalogImportSummary,
  CompanyView,
  CreateCompanyBody,
  DrugView,
  ListCatalogQuery,
  OrganisationStatus,
  UpdateCompanyBody,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { adminCopy } from './copy';

export type CompanySearch = {
  q: string;
  status?: OrganisationStatus;
  page: number;
  limit: number;
};

export type CompanyPage = { items: CompanyView[]; total: number };

export type CatalogPage = { items: DrugView[]; total: number };

const pageMetaSchema = z.object({ total: z.number().int() });
const toast = adminCopy.toast;

/** Medicine companies, as RxDictate makes and looks after them, and the national medicine list. */
export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listCompanies: build.query<CompanyPage, CompanySearch>({
      query: ({ q, ...params }) => ({
        url: '/companies',
        params: q ? { q, ...params } : params,
      }),
      rawResponseSchema: z.array(companyViewSchema),
      transformResponse: (items: CompanyView[], meta) => {
        const page = pageMetaSchema.safeParse(meta?.envelope);
        return { items, total: page.success ? page.data.total : items.length };
      },
      providesTags: [ApiTag.Company],
    }),
    getCompany: build.query<CompanyView, string>({
      query: (id) => `/companies/${id}`,
      rawResponseSchema: companyViewSchema,
      // A publish changes this month's use of its announcement allowance.
      providesTags: [ApiTag.Company, ApiTag.Announcement],
    }),
    /** The company and its first admin, who is texted. */
    createCompany: build.mutation<CompanyView, CreateCompanyBody>({
      extraOptions: { success: toast.created },
      query: (body) => ({ url: '/companies', method: 'POST', body }),
      rawResponseSchema: companyViewSchema,
      invalidatesTags: [ApiTag.Company],
    }),
    updateCompany: build.mutation<
      CompanyView,
      { id: string; body: UpdateCompanyBody }
    >({
      extraOptions: { success: toast.saved },
      query: ({ id, body }) => ({
        url: `/companies/${id}`,
        method: 'PATCH',
        body,
      }),
      rawResponseSchema: companyViewSchema,
      invalidatesTags: [ApiTag.Company],
    }),
    suspendCompany: build.mutation<CompanyView, string>({
      extraOptions: { success: toast.suspended },
      query: (id) => ({ url: `/companies/${id}/suspend`, method: 'POST' }),
      rawResponseSchema: companyViewSchema,
      invalidatesTags: [ApiTag.Company, ApiTag.Submission],
    }),
    reactivateCompany: build.mutation<CompanyView, string>({
      extraOptions: { success: toast.reactivated },
      query: (id) => ({ url: `/companies/${id}/reactivate`, method: 'POST' }),
      rawResponseSchema: companyViewSchema,
      invalidatesTags: [ApiTag.Company, ApiTag.Submission],
    }),
    listCatalog: build.query<CatalogPage, ListCatalogQuery>({
      query: ({ q, ...params }) => ({
        url: '/catalog',
        params: q ? { q, ...params } : params,
      }),
      rawResponseSchema: z.array(drugViewSchema),
      transformResponse: (items: DrugView[], meta) => {
        const page = pageMetaSchema.safeParse(meta?.envelope);
        return { items, total: page.success ? page.data.total : items.length };
      },
      providesTags: [ApiTag.Catalog],
    }),
    /** What loading DRAP's file would do. Changes nothing, so it says nothing. */
    checkCatalogImport: build.mutation<CatalogImportSummary, CatalogImportBody>(
      {
        extraOptions: { quiet: true },
        query: (body) => ({
          url: '/catalog/import/check',
          method: 'POST',
          body,
        }),
        rawResponseSchema: catalogImportSummarySchema,
      },
    ),
    runCatalogImport: build.mutation<CatalogImportSummary, CatalogImportBody>({
      extraOptions: { success: toast.catalogLoaded },
      query: (body) => ({ url: '/catalog/import', method: 'POST', body }),
      rawResponseSchema: catalogImportSummarySchema,
      invalidatesTags: [ApiTag.Catalog],
    }),
  }),
});

export const {
  useListCompaniesQuery,
  useGetCompanyQuery,
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  useSuspendCompanyMutation,
  useReactivateCompanyMutation,
  useListCatalogQuery,
  useCheckCatalogImportMutation,
  useRunCatalogImportMutation,
} = adminApi;
