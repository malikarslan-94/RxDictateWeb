import { useState } from 'react';

import { commonCopy } from '@/constants/copy';
import { Action } from '@/constants/roles';
import { membershipStatusSchema } from '@/contract';
import type { MemberView } from '@/contract';
import { useCan } from '@/hooks/useCan';
import { messageFor, toApiError } from '@/lib/api';
import { maskE164 } from '@/utils/phone';

import { useListMembersQuery, useRemoveMemberMutation } from '../api';

/**
 * A company's or RxDictate's own staff: who's there, adding someone, and
 * removing them. The last admin can't go; the server says so.
 */
export function useOrganisationTeam() {
  const members = useListMembersQuery();
  const canAdd = useCan(Action['member.add']);
  const canRemove = useCan(Action['member.remove']);
  const [removeMember, { isLoading: isRemoving }] = useRemoveMemberMutation();
  const [isAdding, setIsAdding] = useState(false);
  const [removing, setRemoving] = useState<MemberView | null>(null);
  const [removeError, setRemoveError] = useState<string>();

  return {
    rows: (members.data ?? [])
      .filter((member) => member.status === membershipStatusSchema.enum.active)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((member) => ({
        id: member.id,
        name: member.name,
        phone: maskE164(member.phone),
        role: commonCopy.roles[member.role],
        member,
      })),
    isLoading: members.isLoading,
    error: members.error ? messageFor(toApiError(members.error)) : undefined,
    retry: members.refetch,
    canAdd,
    canRemove,
    isAdding,
    openAdd: () => setIsAdding(true),
    closeAdd: () => setIsAdding(false),
    removing,
    askRemove: (member: MemberView) => {
      setRemoveError(undefined);
      setRemoving(member);
    },
    keep: () => setRemoving(null),
    remove: async () => {
      if (!removing) return;
      try {
        await removeMember(removing.id).unwrap();
        setRemoving(null);
      } catch (error) {
        setRemoveError(messageFor(toApiError(error)));
      }
    },
    isRemoving,
    removeError,
  };
}
