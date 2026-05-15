import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { AuthRoute, getApiUrl } from '../utils/api';
import { LoginError } from '../utils/errors';
import { LoginUser } from '../utils/types';

export const useLogin = (authRoute: AuthRoute) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    LoginUser | undefined,
    LoginError,
    { email: string; password: string }
  >({
    mutationFn: async (body) => {
      const response = await fetch(getApiUrl(authRoute, 'login'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const loginError = (await response.json()) as LoginError;
        throw new LoginError(loginError);
      }

      const userData = (await response.json()) as LoginUser;
      return userData;
    },

    onSettled: (userData) => {
      if (!userData) return;

      queryClient.setQueryData([authRoute, 'me'], userData);
      navigate(`/${authRoute}`);
    },
  });
};
