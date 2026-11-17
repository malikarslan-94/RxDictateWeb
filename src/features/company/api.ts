import { z } from 'zod';

import {
  announcementRegistrationViewSchema,
  companyAnnouncementViewSchema,
  companyProductViewSchema,
  companyViewSchema,
  csvCheckViewSchema,
  csvSendViewSchema,
  submissionDetailViewSchema,
  submissionViewSchema,
} from '@/contract';
import type {
  AnnouncementRegistrationView,
  CompanyAnnouncementView,
  CompanyProductView,
  CompanyView,
  CreateCompanyAnnouncementBody,
  CreateProductBody,
  CsvCheckView,
  CsvSendView,
  SubmissionDetailView,
  SubmissionView,
  UpdateProductBody,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { companyCopy } from './copy';

export type ProductSearch = { q: string; page: number; limit: number };
export type ProductPage = { items: CompanyProductView[]; total: number };
export type PageSearch = { page: number; limit: number };
export type OwnAnnouncementPage = {
  items: CompanyAnnouncementView[];
  total: number;
};
export type OwnRegistrationSearch = PageSearch & { id: string };
export type OwnRegistrationPage = {
  items: AnnouncementRegistrationView[];
  total: number;
};

const pageMetaSchema = z.object({ total: z.number().int() });
const SENT = [ApiTag.CompanyProduct, ApiTag.Submission];
const sent = companyCopy.toast.sent;
const totalOf = (
  meta: { envelope?: unknown } | undefined,
  fallback: number,
) => {
  const page = pageMetaSchema.safeParse(meta?.envelope);
  return page.success ? page.data.total : fallback;
};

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
    /** Its own profile, with its announcement allowance and this month's use. */
    getOwnCompany: build.query<CompanyView, void>({
      query: () => '/company',
      rawResponseSchema: companyViewSchema,
      providesTags: [ApiTag.Company, ApiTag.Announcement],
    }),
    /** Every announcement it sponsors, whoever wrote it: totals only. */
    listOwnAnnouncements: build.query<OwnAnnouncementPage, PageSearch>({
      query: (params) => ({ url: '/company/announcements', params }),
      rawResponseSchema: z.array(companyAnnouncementViewSchema),
      transformResponse: (items: CompanyAnnouncementView[], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
      providesTags: [ApiTag.Announcement],
    }),
    /** A new announcement of its own, sent for review. */
    sendAnnouncement: build.mutation<
      SubmissionView,
      CreateCompanyAnnouncementBody
    >({
      extraOptions: { success: sent },
      query: (body) => ({
        url: '/company/announcements',
        method: 'POST',
        body,
      }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: [ApiTag.Submission, ApiTag.Announcement],
    }),
    /** Who registered for one of its own seminars or events. */
    listOwnRegistrations: build.query<
      OwnRegistrationPage,
      OwnRegistrationSearch
    >({
      query: ({ id, ...params }) => ({
        url: `/company/announcements/${id}/registrations`,
        params,
      }),
      rawResponseSchema: z.array(announcementRegistrationViewSchema),
      transformResponse: (items: AnnouncementRegistrationView[], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
      providesTags: [ApiTag.Announcement],
    }),
    /** The server's own CSV of them, saved to the computer as it comes. */
    downloadOwnRegistrations: build.mutation<string, string>({
      query: (id) => ({
        url: `/company/announcements/${id}/registrations.csv`,
        responseHandler: 'text',
      }),
      rawResponseSchema: z.string(),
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
  useGetOwnCompanyQuery,
  useListOwnAnnouncementsQuery,
  useSendAnnouncementMutation,
  useListOwnRegistrationsQuery,
  useDownloadOwnRegistrationsMutation,
} = companyApi;
