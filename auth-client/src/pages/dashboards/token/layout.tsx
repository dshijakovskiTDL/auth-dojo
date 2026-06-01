import { useMe } from '../../../hooks/use-me';
import DashboardLayout from '../layout';

const TokenLayout = () => {
  const userCtx = useMe('token');

  return <DashboardLayout userCtx={userCtx} />;
};

export default TokenLayout;
