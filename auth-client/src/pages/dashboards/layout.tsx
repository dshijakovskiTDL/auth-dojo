import { Navigate, Outlet } from 'react-router';

import { useMe } from '../../hooks/use-me';
import { routes } from '../../utils/routes';

type Props = {
  userCtx: ReturnType<typeof useMe>;
};

const DashboardLayout = ({ userCtx }: Props) => {
  const { user, isLoading, error } = userCtx;

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    console.error(error);
    return <Navigate to="/" />;
  }

  if (user) {
    return <Outlet />;
  }

  return <Navigate to={routes.login} />;
};

export default DashboardLayout;
