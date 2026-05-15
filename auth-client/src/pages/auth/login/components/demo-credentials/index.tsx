import { AuthFlowType } from '../../../../../utils/types';
import Credentials from './credentials';

type Props = {
  authFlow: AuthFlowType;
};

const DemoCredentials = ({ authFlow }: Props) => {
  const isCredentials = authFlow === 'token' || authFlow === 'session';

  return (
    <div className="border-border-col bg-card shadow-card rounded-2xl border px-8 py-4 text-center">
      {isCredentials && <Credentials />}

      {authFlow === 'oauth' && (
        <p>
          Sign in using <b>your existing account</b> through the providers
        </p>
      )}

      {authFlow === '2fa' && (
        <p>
          Please <b>use an existing email</b> to receive the 2FA code on
        </p>
      )}
    </div>
  );
};

export default DemoCredentials;
