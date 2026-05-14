import { Cookie, Globe, ShieldCheck } from 'lucide-react';

import { AuthFlowType } from '../../../../../utils/types';
import Presenter from './presenter';

type Props = {
  authFlow: AuthFlowType;
};

const AuthFlowDetails = ({ authFlow }: Props) => {
  return (
    <>
      {authFlow === 'token' && (
        <Presenter
          title={
            <>
              <ShieldCheck size={15} aria-hidden="true" /> Access + Refresh token
            </>
          }
          description={
            <>
              On login, the server issues a <b>short-lived access token (15 min)</b> and a{' '}
              <b>long-lived refresh token (7 days)</b>. The client stores both and
              silently refreshes when the access token expires.
            </>
          }
          info="Stateless - server holds no session state."
        />
      )}

      {authFlow === 'session' && (
        <Presenter
          title={
            <>
              <Cookie size={15} aria-hidden="true" /> Server-Side Session Cookie
            </>
          }
          description={
            <>
              On login, the server creates a session record in the database and sets an{' '}
              <b>HttpOnly cookie with the session ID</b>. Every request sends the cookie
              automatically.
            </>
          }
          info="Stateful - session data lives on the server."
        />
      )}

      {authFlow === 'oauth' && (
        <Presenter
          title={
            <>
              <Globe size={15} aria-hidden="true" /> OAuth 2.0 + Session
            </>
          }
          description={
            <>
              You are redirected to the provider (Google, GitHub, etc.) for
              authentication. On return, <b>the server exchanges a code for user data</b>
              and creates a local session.
            </>
          }
          info="Delegated auth - provider handles credentials."
        />
      )}

      {authFlow === '2fa' && (
        <Presenter
          title={
            <>
              <ShieldCheck size={15} aria-hidden="true" /> Email 2FA + Session
            </>
          }
          description={
            <>
              After verifying your password, a{' '}
              <b>one-time 6-digit code is sent to your email</b>. The session is only
              fully established after both factors are verified.
            </>
          }
          info="Two-factor - Email based (10 minute window)."
        />
      )}
    </>
  );
};

export default AuthFlowDetails;
