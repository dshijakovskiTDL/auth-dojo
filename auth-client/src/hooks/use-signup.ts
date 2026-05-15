import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { API_BASE_URL } from '../utils/api';
import { routes } from '../utils/routes';

type SignupUser = {
  email: string;
  name: string;
  password: string;
};

export const useSignup = () => {
  const navigate = useNavigate();

  return useMutation<boolean, Error, SignupUser>({
    mutationFn: async (body) => {
      const apiUrl = new URL(API_BASE_URL + '/signup');

      const response = await fetch(apiUrl.toString(), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const { error } = (await response.json()) as { error: string };
        throw new Error(error);
      }

      return true;
    },

    onSettled: (success) => {
      if (!success) return;

      navigate(routes.login);
    },
  });
};
