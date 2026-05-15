import { Navigate, Route, Routes } from 'react-router';

import AuthLayout from './pages/auth/layout';
import LoginPage from './pages/auth/login';
import SignUpPage from './pages/auth/signup';
import TwoFactorDashboard from './pages/dashboards/2fa';
import TwoFactorLayout from './pages/dashboards/2fa/layout';
import OAuthDashboard from './pages/dashboards/oauth';
import OAuthLayout from './pages/dashboards/oauth/layout';
import SessionDashboard from './pages/dashboards/session';
import SessionLayout from './pages/dashboards/session/layout';
import TokenDashboard from './pages/dashboards/token';
import TokenLayout from './pages/dashboards/token/layout';
import { routes } from './utils/routes';

// TODO: Add route splitting

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />}></Route>
        <Route path="signup" element={<SignUpPage />}></Route>

        {/* TODO: Add verify page */}
      </Route>

      <Route path="token" element={<TokenLayout />}>
        <Route index element={<TokenDashboard />} />
      </Route>

      <Route path="session" element={<SessionLayout />}>
        <Route index element={<SessionDashboard />} />
      </Route>

      <Route path="oauth" element={<OAuthLayout />}>
        <Route index element={<OAuthDashboard />} />
      </Route>

      <Route path="2fa" element={<TwoFactorLayout />}>
        <Route index element={<TwoFactorDashboard />} />
      </Route>

      <Route path="/" element={<Navigate to={routes.login} />} />
    </Routes>
  );
}

export default App;
