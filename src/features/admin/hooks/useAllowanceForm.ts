import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { CompanyView } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { useUpdateCompanyMutation } from '../api';
import { allowanceSchema } from '../schemas';
import { toAllowanceBody, toAllowanceForm } from '../utils';

/**
 * A company's announcement allowance: posts a month and people per post,
 * blank for no limit. Publishing past it is refused by the server.
 */
export function useAllowanceForm({
  company,
  onSaved,
}: {
  company: CompanyView;
  onSaved: () => void;
}) {
  const [updateCompany, updating] = useUpdateCompanyMutation();
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(allowanceSchema),
    defaultValues: toAllowanceForm(company.announcementAllowance),
  });

  return {
    control,
    submit: handleSubmit(async (values) => {
      try {
        await updateCompany({
          id: company.id,
          body: { announcementAllowance: toAllowanceBody(values) },
        }).unwrap();
        onSaved();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving: updating.isLoading,
    formError: formState.errors.root?.message,
  };
}
