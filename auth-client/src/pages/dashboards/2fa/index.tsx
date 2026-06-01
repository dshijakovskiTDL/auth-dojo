import { useLogout } from '../../../hooks/use-logout';

const TwoFactorDashboard = () => {
  const { logout } = useLogout('2fa');

  return (
    <div>
      <p>2FA Dashboard</p> <button onClick={logout}>Log Out</button>
    </div>
  );
};

export default TwoFactorDashboard;
