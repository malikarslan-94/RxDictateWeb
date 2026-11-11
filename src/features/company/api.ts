import { z } from 'zod';

import {
  companyProductViewSchema,
  csvCheckViewSchema,
  csvSendViewSchema,
  submissionDetailViewSchema,
} from '@/contract';
import type {
  CompanyProductView,
  CreateProductBody,
  CsvCheckView,
  CsvSendView,
  SubmissionDetailView,
  UpdateProductBody,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { companyCopy } from './copy';

export type ProductSearch = { q: string; page: number; limit: number };
export type ProductPage = { items: CompanyProductView[]; total: number };

const pageMetaSchema = z.object({ total: z.number().int() });
const SENT = [ApiTag.CompanyProduct, ApiTag.Submission];
const sent = companyCopy.toast.sent;

/**
 * A company's own area. Every change is a submission: nothing here changes
 * the catalog until RxDictate approves it.
 */
export const companyApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listProducts: build.query<ProductPage, ProductSearch>({
      query: ({ q, ...params }) => ({
        url: '/company/products',
        params: q ? { q, ...params } : params,
      }),
      rawResponseSchema: z.array(companyProductViewSchema),
      transformResponse: (items: CompanyProductView[], meta) => {
        const page = pageMetaSchema.safeParse(meta?.envelope);
        return { items, total: page.success ? page.data.total : items.length };
      },
      providesTags: [ApiTag.CompanyProduct],
    }),
    createProduct: build.mutation<SubmissionDetailView, CreateProductBody>({
      extraOptions: { success: sent },
      query: (body) => ({ url: '/company/products', method: 'POST', body }),
      rawResponseSchema: submissionDetailViewSchema,
      invalidatesTags: SENT,
    }),
    updateProduct: build.mutation<
      SubmissionDetailView,
      { id: string; body: UpdateProductBody }
    >({
      extraOptions: { success: sent },
      query: ({ id, body }) => ({
        url: `/company/products/${id}`,
        method: 'PATCH',
        body,
      }),
      rawResponseSchema: submissionDetailViewSchema,
      invalidatesTags: SENT,
    }),
    discontinueProduct: build.mutation<SubmissionDetailView, string>({
      extraOptions: { success: sent },
      query: (id) => ({
        url: `/company/products/${id}/discontinue`,
        method: 'POST',
      }),
      rawResponseSchema: submissionDetailViewSchema,
      invalidatesTags: SENT,
    }),
    claimProduct: build.mutation<SubmissionDetailView, string>({
      extraOptions: { success: sent },
      query: (registrationNo) => ({
        url: '/company/products/claim',
        method: 'POST',
        body: { registrationNo },
      }),
      rawResponseSchema: submissionDetailViewSchema,
      invalidatesTags: SENT,
    }),
    /** Changes nothing: what each row would become, and its problems. */
    checkCsv: build.mutation<CsvCheckView, string>({
      extraOptions: { quiet: true },
      query: (csv) => ({
        url: '/company/products/csv/check',
        method: 'POST',
        body: { csv },
      }),
      rawResponseSchema: csvCheckViewSchema,
    }),
    sendCsv: build.mutation<CsvSendView, string>({
      extraOptions: { success: sent },
      query: (csv) => ({
        url: '/company/products/csv',
        method: 'POST',
        body: { csv },
      }),
      rawResponseSchema: csvSendViewSchema,
      invalidatesTags: SENT,
    }),
  }),
});

export const {
  useListProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDiscontinueProductMutation,
  useClaimProductMutation,
  useCheckCsvMutation,
  useSendCsvMutation,
} = companyApi;
