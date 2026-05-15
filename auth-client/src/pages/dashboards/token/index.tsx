import { useLogout } from '../../../hooks/use-logout';

const TokenDashboard = () => {
  const { logout } = useLogout('token');
  return (
    <div>
      <p>Token Dashboard</p> <button onClick={logout}>Log Out</button>
    </div>
  );
};

export default TokenDashboard;
