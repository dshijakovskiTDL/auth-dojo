import { useLogout } from '../../../hooks/use-logout';

const SessionDashboard = () => {
  const { logout } = useLogout('session');

  return (
    <div>
      <p>Session Dashboard</p> <button onClick={logout}>Log Out</button>
    </div>
  );
};

export default SessionDashboard;
