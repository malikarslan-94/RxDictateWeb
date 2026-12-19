import { z } from 'zod';

import {
  announcementPersonViewSchema,
  announcementProductViewSchema,
  announcementReachRowSchema,
  announcementRegistrationViewSchema,
  announcementSlotViewSchema,
  announcementStateViewSchema,
  announcementStatsViewSchema,
  announcementViewSchema,
  audienceCountViewSchema,
  companyProductViewSchema,
  uploadTicketSchema,
} from '@/contract';
import type {
  AnnouncementEventType,
  AnnouncementPeopleQuery,
  AnnouncementPersonView,
  AnnouncementPlacement,
  AnnouncementProductView,
  AnnouncementReachRow,
  AnnouncementSlotView,
  AnnouncementStateView,
  AnnouncementStatsView,
  AnnouncementView,
  AudienceCountBody,
  AudienceCountView,
  AudiencePeopleBody,
  CompanyProductView,
  CreateAnnouncementBody,
  CreateAnnouncementImageBody,
  SearchAnnouncementProductsQuery,
  UpdateAnnouncementBody,
  UploadTicket,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { AnnouncementEvent } from './constants';
import { announcementsCopy } from './copy';
import type {
  AnnouncementPage,
  AnnouncementSearch,
  AudiencePeoplePage,
  OwnProductSearch,
  ReachPage,
  ReachSearch,
  RegistrationPage,
  RegistrationSearch,
} from './types';

const toast = announcementsCopy.toast;
const tags = [ApiTag.Announcement];
const pageMetaSchema = z.object({ total: z.number().int() });
const totalOf = (
  meta: { envelope?: unknown } | undefined,
  fallback: number,
) => {
  const page = pageMetaSchema.safeParse(meta?.envelope);
  return page.success ? page.data.total : fallback;
};

/** What a clinic member's slots show, and what they do with it. */
export const announcementsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSlots: build.query<AnnouncementSlotView[], AnnouncementPlacement>({
      query: (placement) => ({
        url: '/announcements/slots',
        params: { placement },
      }),
      rawResponseSchema: z.array(announcementSlotViewSchema),
      providesTags: tags,
    }),
    /** Measurement: never announced, and only a dismissal changes the slots. */
    sendAnnouncementEvent: build.mutation<
      AnnouncementStateView,
      { id: string; type: AnnouncementEventType }
    >({
      extraOptions: { quiet: true },
      query: ({ id, type }) => ({
        url: `/announcements/${id}/events`,
        method: 'POST',
        body: { type },
      }),
      rawResponseSchema: announcementStateViewSchema,
      invalidatesTags: (_result, _error, { type }) =>
        type === AnnouncementEvent.dismissed ? tags : [],
    }),
    setReminder: build.mutation<AnnouncementStateView, string>({
      extraOptions: { success: toast.reminded },
      query: (id) => ({ url: `/announcements/${id}/reminder`, method: 'POST' }),
      rawResponseSchema: announcementStateViewSchema,
      invalidatesTags: tags,
    }),
    clearReminder: build.mutation<AnnouncementStateView, string>({
      extraOptions: { success: toast.unreminded },
      query: (id) => ({
        url: `/announcements/${id}/reminder`,
        method: 'DELETE',
      }),
      rawResponseSchema: announcementStateViewSchema,
      invalidatesTags: tags,
    }),
    register: build.mutation<AnnouncementStateView, string>({
      extraOptions: { success: toast.registered },
      query: (id) => ({
        url: `/announcements/${id}/register`,
        method: 'POST',
        body: { consent: true },
      }),
      rawResponseSchema: announcementStateViewSchema,
      invalidatesTags: tags,
    }),
    unregister: build.mutation<AnnouncementStateView, string>({
      extraOptions: { success: toast.unregistered },
      query: (id) => ({
        url: `/announcements/${id}/register`,
        method: 'DELETE',
      }),
      rawResponseSchema: announcementStateViewSchema,
      invalidatesTags: tags,
    }),
    /** A whole announcement, as the console sees it. */
    getAnnouncement: build.query<AnnouncementView, string>({
      query: (id) => `/announcements/${id}`,
      rawResponseSchema: announcementViewSchema,
      providesTags: tags,
    }),
    listAnnouncements: build.query<AnnouncementPage, AnnouncementSearch>({
      query: (params) => ({ url: '/announcements', params }),
      rawResponseSchema: z.array(announcementViewSchema),
      transformResponse: (items: AnnouncementView[], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
      providesTags: tags,
    }),
    createAnnouncement: build.mutation<
      AnnouncementView,
      CreateAnnouncementBody
    >({
      extraOptions: { success: toast.created },
      query: (body) => ({ url: '/announcements', method: 'POST', body }),
      rawResponseSchema: announcementViewSchema,
      invalidatesTags: tags,
    }),
    updateAnnouncement: build.mutation<
      AnnouncementView,
      { id: string; body: UpdateAnnouncementBody }
    >({
      extraOptions: { success: toast.saved },
      query: ({ id, body }) => ({
        url: `/announcements/${id}`,
        method: 'PATCH',
        body,
      }),
      rawResponseSchema: announcementViewSchema,
      invalidatesTags: tags,
    }),
    publishAnnouncement: build.mutation<AnnouncementView, string>({
      extraOptions: { success: toast.published },
      query: (id) => ({ url: `/announcements/${id}/publish`, method: 'POST' }),
      rawResponseSchema: announcementViewSchema,
      invalidatesTags: tags,
    }),
    withdrawAnnouncement: build.mutation<AnnouncementView, string>({
      extraOptions: { success: toast.withdrawn },
      query: (id) => ({ url: `/announcements/${id}/withdraw`, method: 'POST' }),
      rawResponseSchema: announcementViewSchema,
      invalidatesTags: tags,
    }),
    /** Step one of adding an image: somewhere to PUT it. */
    createAnnouncementImage: build.mutation<
      UploadTicket,
      CreateAnnouncementImageBody
    >({
      extraOptions: { quiet: true },
      query: (body) => ({ url: '/announcements/images', method: 'POST', body }),
      rawResponseSchema: uploadTicketSchema,
    }),
    /** A read, sent as a POST because an audience doesn't fit in a URL. */
    countAudience: build.query<AudienceCountView, AudienceCountBody>({
      query: (body) => ({
        url: '/announcements/audience-count',
        method: 'POST',
        body,
      }),
      rawResponseSchema: audienceCountViewSchema,
    }),
    /** Who an audience reaches now, by name: a POST, as the count is. */
    listAudiencePeople: build.query<AudiencePeoplePage, AudiencePeopleBody>({
      query: (body) => ({
        url: '/announcements/audience-people',
        method: 'POST',
        body,
      }),
      rawResponseSchema: z.array(announcementPersonViewSchema),
      transformResponse: (items: AnnouncementPersonView[], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
    }),
    /** The national catalog for a product announcement, whatever any clinic's lists say. */
    searchAnnouncementProducts: build.query<
      AnnouncementProductView[],
      SearchAnnouncementProductsQuery
    >({
      query: (params) => ({ url: '/announcements/products', params }),
      rawResponseSchema: z.array(announcementProductViewSchema),
      providesTags: [ApiTag.Medicine],
    }),
    /**
     * A company's own products, for its own announcement's medicine. The
     * company's area lists the same; this feature can't import that one.
     */
    searchOwnProducts: build.query<CompanyProductView[], OwnProductSearch>({
      query: ({ q, ...params }) => ({
        url: '/company/products',
        params: q ? { q, ...params } : params,
      }),
      rawResponseSchema: z.array(companyProductViewSchema),
      providesTags: [ApiTag.CompanyProduct],
    }),
    /** Clinic members to choose by name or phone. */
    searchPeople: build.query<
      AnnouncementPersonView[],
      AnnouncementPeopleQuery
    >({
      query: (params) => ({ url: '/announcements/people', params }),
      rawResponseSchema: z.array(announcementPersonViewSchema),
    }),
    /** Who was shown a sender's announcements, or one's, person by person. */
    listReach: build.query<ReachPage, ReachSearch>({
      query: (params) => ({ url: '/announcements/reach', params }),
      rawResponseSchema: z.array(announcementReachRowSchema),
      transformResponse: (items: AnnouncementReachRow[], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
      providesTags: tags,
    }),
    getAnnouncementStats: build.query<AnnouncementStatsView, string>({
      query: (id) => `/announcements/${id}/stats`,
      rawResponseSchema: announcementStatsViewSchema,
      providesTags: tags,
    }),
    listRegistrations: build.query<RegistrationPage, RegistrationSearch>({
      query: ({ id, ...params }) => ({
        url: `/announcements/${id}/registrations`,
        params,
      }),
      rawResponseSchema: z.array(announcementRegistrationViewSchema),
      transformResponse: (items: RegistrationPage['items'], meta) => ({
        items,
        total: totalOf(meta, items.length),
      }),
      providesTags: tags,
    }),
    /** The server's own CSV, saved to the computer as it comes. */
    downloadRegistrations: build.mutation<string, string>({
      query: (id) => ({
        url: `/announcements/${id}/registrations.csv`,
        responseHandler: 'text',
      }),
      rawResponseSchema: z.string(),
    }),
  }),
});

export const {
  useGetSlotsQuery,
  useSendAnnouncementEventMutation,
  useSetReminderMutation,
  useClearReminderMutation,
  useRegisterMutation,
  useUnregisterMutation,
  useGetAnnouncementQuery,
  useListAnnouncementsQuery,
  useCreateAnnouncementMutation,
  useUpdateAnnouncementMutation,
  usePublishAnnouncementMutation,
  useWithdrawAnnouncementMutation,
  useCreateAnnouncementImageMutation,
  useCountAudienceQuery,
  useListAudiencePeopleQuery,
  useSearchAnnouncementProductsQuery,
  useSearchOwnProductsQuery,
  useSearchPeopleQuery,
  useListReachQuery,
  useGetAnnouncementStatsQuery,
  useListRegistrationsQuery,
  useDownloadRegistrationsMutation,
} = announcementsApi;
