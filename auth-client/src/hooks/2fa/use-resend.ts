import { useMutation } from '@tanstack/react-query';

import { getApiUrl } from '../../utils/api';

export const useResendCode = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await fetch(getApiUrl('2fa', 'resend'), {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        const { error } = (await response.json()) as { error: string };
        throw new Error(error);
      }

      return true;
    },

    onError: (error) => {
      // TODO: Show toast
      console.error(error);
    },

    onSuccess: () => {
      // TODO: Show toast
      alert('Code resent successfully! Please check your email');
    },
  });
};
