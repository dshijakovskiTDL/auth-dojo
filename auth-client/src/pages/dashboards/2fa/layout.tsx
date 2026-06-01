import { useMe } from '../../../hooks/use-me';
import DashboardLayout from '../layout';

const TwoFactorLayout = () => {
  const userCtx = useMe('2fa');

  return <DashboardLayout userCtx={userCtx} />;
};

export default TwoFactorLayout;
