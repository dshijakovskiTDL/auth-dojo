import { useLogout } from '../../../hooks/use-logout';

const OAuthDashboard = () => {
  const { logout } = useLogout('oauth');

  return (
    <div>
      <p>OAuth Dashboard</p> <button onClick={logout}>Log Out</button>
    </div>
  );
};

export default OAuthDashboard;
