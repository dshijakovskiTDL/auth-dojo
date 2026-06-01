import { useMe } from '../../../hooks/use-me';
import DashboardLayout from '../layout';

const OAuthLayout = () => {
  const userCtx = useMe('oauth');

  return <DashboardLayout userCtx={userCtx} />;
};

export default OAuthLayout;
