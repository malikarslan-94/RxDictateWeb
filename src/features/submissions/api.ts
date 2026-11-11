import { z } from 'zod';

import { submissionDetailViewSchema, submissionViewSchema } from '@/contract';
import type {
  ApproveSubmissionBody,
  RejectSubmissionBody,
  ResubmitSubmissionBody,
  SubmissionDetailView,
  SubmissionStatus,
  SubmissionType,
  SubmissionView,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { submissionsCopy } from './copy';

export type SubmissionSearch = {
  status?: SubmissionStatus;
  type?: SubmissionType;
  organisationId?: string;
  uploadId?: string;
  page: number;
  limit: number;
};

export type SubmissionPage = { items: SubmissionView[]; total: number };

const pageMetaSchema = z.object({ total: z.number().int() });
const toast = submissionsCopy.toast;
/** A decision changes the queue, the sender's products and what doctors are suggested. */
const DECIDED = [ApiTag.Submission, ApiTag.CompanyProduct, ApiTag.Medicine];

/**
 * The review queue. A reviewer sees every organisation's; a company or a
 * clinic sees only its own, which the server decides.
 */
export const submissionsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listSubmissions: build.query<SubmissionPage, SubmissionSearch>({
      query: (params) => ({ url: '/submissions', params }),
      rawResponseSchema: z.array(submissionViewSchema),
      transformResponse: (items: SubmissionView[], meta) => {
        const page = pageMetaSchema.safeParse(meta?.envelope);
        return { items, total: page.success ? page.data.total : items.length };
      },
      providesTags: [ApiTag.Submission],
    }),
    getSubmission: build.query<SubmissionDetailView, string>({
      query: (id) => `/submissions/${id}`,
      rawResponseSchema: submissionDetailViewSchema,
      providesTags: [ApiTag.Submission],
    }),
    approveSubmission: build.mutation<
      SubmissionView,
      { id: string; body: ApproveSubmissionBody }
    >({
      extraOptions: { success: toast.approved },
      query: ({ id, body }) => ({
        url: `/submissions/${id}/approve`,
        method: 'POST',
        body,
      }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: DECIDED,
    }),
    rejectSubmission: build.mutation<
      SubmissionView,
      { id: string; body: RejectSubmissionBody }
    >({
      extraOptions: { success: toast.rejected },
      query: ({ id, body }) => ({
        url: `/submissions/${id}/reject`,
        method: 'POST',
        body,
      }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: DECIDED,
    }),
    requestChanges: build.mutation<
      SubmissionView,
      { id: string; note: string }
    >({
      extraOptions: { success: toast.changesRequested },
      query: ({ id, note }) => ({
        url: `/submissions/${id}/request-changes`,
        method: 'POST',
        body: { note },
      }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: DECIDED,
    }),
    /** A `changesRequested` one, again, as the same submission. */
    resubmitSubmission: build.mutation<
      SubmissionView,
      { id: string; body: ResubmitSubmissionBody }
    >({
      extraOptions: { success: toast.resubmitted },
      query: ({ id, body }) => ({
        url: `/submissions/${id}`,
        method: 'PATCH',
        body,
      }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: DECIDED,
    }),
    withdrawSubmission: build.mutation<SubmissionView, string>({
      extraOptions: { success: toast.withdrawn },
      query: (id) => ({ url: `/submissions/${id}/withdraw`, method: 'POST' }),
      rawResponseSchema: submissionViewSchema,
      invalidatesTags: DECIDED,
    }),
  }),
});

export const {
  useListSubmissionsQuery,
  useGetSubmissionQuery,
  useApproveSubmissionMutation,
  useRejectSubmissionMutation,
  useRequestChangesMutation,
  useResubmitSubmissionMutation,
  useWithdrawSubmissionMutation,
} = submissionsApi;
