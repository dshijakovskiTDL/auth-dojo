import { Route, Routes } from 'react-router';

import AuthLayout from './pages/auth/layout';
import LoginPage from './pages/auth/login';
import SignUpPage from './pages/auth/signup';

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />}></Route>
        <Route path="signup" element={<SignUpPage />}></Route>

        {/* TODO: Add verify page */}
      </Route>
    </Routes>
  );
}

export default App;
