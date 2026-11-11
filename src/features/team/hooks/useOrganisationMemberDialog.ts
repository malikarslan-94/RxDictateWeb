import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { commonCopy } from '@/constants/copy';
import {
  ROLES_BY_ORGANISATION_TYPE,
  addOrganisationMemberBodySchema,
} from '@/contract';
import { messageFor, toApiError } from '@/lib/api';
import { selectActiveMembership } from '@/lib/session';
import { useAppSelector } from '@/store/hooks';

import { useAddOrganisationMemberMutation } from '../api';
import { organisationMemberSchema } from '../schemas';
import type { OrganisationMemberInput } from '../schemas';

/** Adding someone to a company or to RxDictate, with one of its roles. */
export function useOrganisationMemberDialog(onSaved: () => void) {
  const membership = useAppSelector(selectActiveMembership);
  const here = membership
    ? ROLES_BY_ORGANISATION_TYPE[membership.organisationType]
    : [];
  // Only this organisation's roles; a clinic's team has its own dialogs.
  const roles = addOrganisationMemberBodySchema.shape.role.options.filter(
    (role) => here.includes(role),
  );
  const [addMember, { isLoading: isSaving }] =
    useAddOrganisationMemberMutation();
  const defaults: OrganisationMemberInput = {
    name: '',
    phone: '',
    role: roles[roles.length - 1],
  };
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(organisationMemberSchema),
    defaultValues: defaults,
  });

  return {
    control,
    roleOptions: roles.map((role) => ({
      value: role,
      label: commonCopy.roles[role],
    })),
    submit: handleSubmit(async (values) => {
      try {
        await addMember({
          name: values.name,
          phone: values.phone,
          role: values.role,
        }).unwrap();
        onSaved();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving,
    formError: formState.errors.root?.message,
  };
}
