import { useQuery } from '@tanstack/react-query';

import { API_BASE_URL } from '../../../../../utils/api';

const Credentials = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['demo-credentials'],

    queryFn: async () => {
      const url = new URL(API_BASE_URL + '/demo-credentials');
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch credentials');
      }

      const credentials = (await response.json()) as { email: string; password: string };
      return credentials;
    },
  });

  if (error) {
    return null;
  }

  return (
    <p className="flex items-center justify-center gap-2">
      Demo credentials:{' '}
      {isLoading && (
        <span className="bg-muted-foreground/20 inline-flex flex-1 animate-pulse self-center rounded-md p-2.5"></span>
      )}
      {data && (
        <span>
          <span className="font-semibold select-all">{data?.email}</span> /{' '}
          <span className="font-semibold select-all">{data?.password}</span>
        </span>
      )}
    </p>
  );
};

export default Credentials;
