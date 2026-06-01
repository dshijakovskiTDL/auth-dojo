import { useMutation } from '@tanstack/react-query';

import { getApiUrl } from '../../utils/api';
import { LoginError } from '../../utils/errors';

export const useLogin2fa = (onSuccess: (email: string) => void) => {
  return useMutation<string, LoginError, { email: string; password: string }>({
    mutationFn: async (body) => {
      const response = await fetch(getApiUrl('2fa', 'login'), {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const loginError = (await response.json()) as LoginError;
        throw new LoginError(loginError);
      }

      return body.email;
    },

    onSettled: (email) => {
      if (!email) return;

      onSuccess(email);
    },
  });
};
