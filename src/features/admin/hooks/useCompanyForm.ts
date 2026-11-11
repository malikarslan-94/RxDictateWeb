import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { PROVINCES, PROVINCE_LABELS } from '@/contract';
import type { CompanyView } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { useCreateCompanyMutation, useUpdateCompanyMutation } from '../api';
import { adminCopy } from '../copy';
import { companySchema } from '../schemas';
import {
  EMPTY_COMPANY,
  toCompanyBody,
  toCompanyForm,
  toNewCompanyBody,
} from '../utils';

const copy = adminCopy.form;

/** Adding a company with the person who runs it, or correcting one's details. */
export function useCompanyForm({
  company,
  onSaved,
}: {
  /** The company being edited, or null to add one. */
  company: CompanyView | null;
  onSaved: () => void;
}) {
  const isNew = company === null;
  const [createCompany, creating] = useCreateCompanyMutation();
  const [updateCompany, updating] = useUpdateCompanyMutation();
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(companySchema(isNew)),
    defaultValues: company ? toCompanyForm(company) : EMPTY_COMPANY,
  });

  return {
    isNew,
    title: isNew ? copy.addTitle : copy.editTitle,
    submitLabel: isNew ? copy.add : copy.save,
    control,
    provinceOptions: PROVINCES.map((province) => ({
      value: province,
      label: PROVINCE_LABELS[province],
    })),
    submit: handleSubmit(async (values) => {
      try {
        if (company) {
          await updateCompany({
            id: company.id,
            body: toCompanyBody(values),
          }).unwrap();
        } else {
          await createCompany(toNewCompanyBody(values)).unwrap();
        }
        onSaved();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving: creating.isLoading || updating.isLoading,
    formError: formState.errors.root?.message,
  };
}
