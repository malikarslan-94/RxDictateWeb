import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { commonCopy } from '@/constants/copy';
import { medicineFormSchema } from '@/contract';
import { messageFor, toApiError } from '@/lib/api';

import { productSchema } from '../schemas';
import type { ProductInput, ProductValues } from '../schemas';

/**
 * A product's details, for a new one, a change, or a correction sent again.
 * Whoever opens it says what sending does; a failure stays beside the fields.
 */
export function useProductForm({
  initial,
  withRegistrationNo,
  onSend,
  onSaved,
}: {
  initial: ProductInput;
  withRegistrationNo: boolean;
  /** Resolves once sent, or throws what the server said. */
  onSend: (values: ProductValues) => Promise<unknown>;
  onSaved: () => void;
}) {
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(productSchema(withRegistrationNo)),
    defaultValues: initial,
  });

  return {
    control,
    withRegistrationNo,
    formOptions: medicineFormSchema.options.map((form) => ({
      value: form,
      label: commonCopy.medicineForms[form],
    })),
    submit: handleSubmit(async (values) => {
      try {
        await onSend(values);
        onSaved();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving: formState.isSubmitting,
    formError: formState.errors.root?.message,
  };
}
