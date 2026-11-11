import { z } from 'zod';

import { memberViewSchema } from '@/contract';
import type {
  AddMemberBody,
  AddOrganisationMemberBody,
  MemberView,
  UpdateMemberBody,
} from '@/contract';
import { ApiTag, baseApi } from '@/lib/api';

import { teamCopy } from './copy';

/** An organisation's team: a clinic's, a company's or RxDictate's. The server decides who may change it. */
export const teamApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Everyone ever added, removed members included. */
    listMembers: build.query<MemberView[], void>({
      query: () => '/members',
      rawResponseSchema: z.array(memberViewSchema),
      providesTags: [ApiTag.Member],
    }),
    /** By phone number: the server finds or creates the account. */
    addMember: build.mutation<MemberView, AddMemberBody>({
      extraOptions: { success: teamCopy.toast.added },
      query: (body) => ({ url: '/members', method: 'POST', body }),
      rawResponseSchema: memberViewSchema,
      invalidatesTags: [ApiTag.Member],
    }),
    /** A company's or RxDictate's own staff: by phone, with one of its roles. */
    addOrganisationMember: build.mutation<
      MemberView,
      AddOrganisationMemberBody
    >({
      extraOptions: { success: teamCopy.toast.added },
      query: (body) => ({ url: '/members', method: 'POST', body }),
      rawResponseSchema: memberViewSchema,
      invalidatesTags: [ApiTag.Member],
    }),
    updateMember: build.mutation<
      MemberView,
      { id: string; body: UpdateMemberBody }
    >({
      extraOptions: { success: teamCopy.toast.updated },
      query: ({ id, body }) => ({
        url: `/members/${id}`,
        method: 'PATCH',
        body,
      }),
      rawResponseSchema: memberViewSchema,
      invalidatesTags: [ApiTag.Member],
    }),
    /** Access stops at once; what they did stays on record under their name. */
    removeMember: build.mutation<MemberView, string>({
      extraOptions: { success: teamCopy.toast.removed },
      query: (id) => ({ url: `/members/${id}`, method: 'DELETE' }),
      rawResponseSchema: memberViewSchema,
      invalidatesTags: [ApiTag.Member],
    }),
  }),
});

export const {
  useListMembersQuery,
  useAddMemberMutation,
  useAddOrganisationMemberMutation,
  useUpdateMemberMutation,
  useRemoveMemberMutation,
} = teamApi;
