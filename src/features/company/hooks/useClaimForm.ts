import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { messageFor, toApiError } from '@/lib/api';

import { useClaimProductMutation } from '../api';
import { claimSchema } from '../schemas';

/** Claiming a DRAP-listed product by its registration number. */
export function useClaimForm(onSaved: () => void) {
  const [claim, { isLoading: isSaving }] = useClaimProductMutation();
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(claimSchema),
    defaultValues: { registrationNo: '' },
  });

  return {
    control,
    submit: handleSubmit(async ({ registrationNo }) => {
      try {
        await claim(registrationNo).unwrap();
        onSaved();
      } catch (error) {
        setError('root', { message: messageFor(toApiError(error)) });
      }
    }),
    isSaving,
    formError: formState.errors.root?.message,
  };
}
