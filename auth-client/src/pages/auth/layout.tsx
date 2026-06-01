import { Navigate, Outlet } from 'react-router';

import { useTwoFactorUser } from '../../context/2fa-user';
import { useOAuthUser } from '../../context/oauth-user';
import { useSessionUser } from '../../context/session-user';
import { useTokenUser } from '../../context/token-user';
import { routes } from '../../utils/routes';

const AuthLayout = () => {
  const tokenUser = useTokenUser();
  const sessionUser = useSessionUser();
  const oAuthUser = useOAuthUser();
  const twoFactorUser = useTwoFactorUser();

  if (tokenUser.user) {
    return <Navigate to={routes.token} />;
  }

  if (sessionUser.user) {
    return <Navigate to={routes.session} />;
  }

  if (oAuthUser.user) {
    return <Navigate to={routes.oauth} />;
  }

  if (twoFactorUser.user) {
    return <Navigate to={routes.twoFactor} />;
  }

  const isLoading = [tokenUser, sessionUser, oAuthUser, twoFactorUser].reduce(
    (acc, usr) => acc || usr.isLoading,
    false,
  );

  if (isLoading) {
    //   TODO: Maybe a loading skeleton/spinner?
    return null;
  }

  return <Outlet />;
};

export default AuthLayout;
