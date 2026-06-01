import { useMe } from '../../../hooks/use-me';
import DashboardLayout from '../layout';

const SessionLayout = () => {
  const userCtx = useMe('session');

  return <DashboardLayout userCtx={userCtx} />;
};

export default SessionLayout;
