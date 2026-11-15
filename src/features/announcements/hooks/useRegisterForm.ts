import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useRegisterMutation } from '../api';
import { announcementsCopy } from '../copy';

const copy = announcementsCopy.register;

const registerFormSchema = z.object({
  consent: z.boolean().refine(Boolean, copy.consentRequired),
});

/**
 * Registering for a seminar or an event. The person's name, phone and clinic
 * go to the organiser, so they tick that they agree first.
 */
export function useRegisterForm(id: string, onDone: () => void) {
  const [register, registering] = useRegisterMutation();
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { consent: false },
  });

  return {
    control,
    isSending: registering.isLoading,
    submit: handleSubmit(async () => {
      // A failure says why in a toast; the dialog stays for another try.
      const result = await register(id);
      if (!('error' in result)) onDone();
    }),
  };
}
