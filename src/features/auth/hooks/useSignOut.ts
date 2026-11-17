import { useState } from 'react';

import { useAppDispatch } from '@/store/hooks';

import { signOut } from '../signOut';
import type { SignOutOptions } from '../signOut';

/** signOut for a page, with a flag for its button. */
export function useSignOut() {
  const dispatch = useAppDispatch();
  const [isSigningOut, setIsSigningOut] = useState(false);

  return {
    signOut: async (options: SignOutOptions) => {
      setIsSigningOut(true);
      // From a signed-in area the router moves to Sign in by the time this
      // settles. A page already in the sign-in area moves itself.
      await dispatch(signOut(options));
    },
    isSigningOut,
  };
}
