import { useSearchParams } from 'react-router';

import ErrorMessage from '../../../../../components/forms/error-message';
import OAuthButton from '../../../../../components/forms/oauth-button';

const OAuthForm = () => {
  const [searchParams] = useSearchParams();
  const error = decodeURIComponent(searchParams.get('error') || '');
  const method = decodeURIComponent(searchParams.get('method') || '');

  return (
    <form className="flex h-full flex-col justify-evenly">
      {error && (
        <ErrorMessage>
          <span className="capitalize">{method}</span> OAuth: {error}
        </ErrorMessage>
      )}

      <OAuthButton provider="google" />

      <OAuthButton provider="github" />

      <OAuthButton provider="facebook" />

      <OAuthButton provider="twitter" />

      <OAuthButton provider="linkedin" />
    </form>
  );
};

export default OAuthForm;
