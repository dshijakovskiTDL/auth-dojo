import { Link } from 'react-router';

import AuthFlowSwitcher from '../../../components/auth-flow-switch';
import { useAuthFlow } from '../../../components/auth-flow-switch/use-auth-flow';
import { routes } from '../../../utils/routes';
import AuthFlowDetails from './components/auth-flow-details';
import DemoCredentials from './components/demo-credentials';
import LoginForm from './components/login-form';
import OAuthForm from './components/oauth-form';

const LoginPage = () => {
  const { authFlow, subtitle, setAuthFlow } = useAuthFlow();

  return (
    <div className="w-full max-w-md space-y-5">
      <div className="shadow-card bg-card border-border-col space-y-5 rounded-2xl border p-4 sm:p-6">
        <div>
          <h2 className="text-2xl leading-relaxed">Sign in</h2>
          <p>{subtitle}</p>
        </div>

        <AuthFlowSwitcher activeTab={authFlow} onChange={setAuthFlow} />

        <AuthFlowDetails authFlow={authFlow} />

        {(authFlow === 'token' || authFlow === 'session') && (
          <LoginForm authFlow={authFlow} />
        )}

        {authFlow === 'oauth' && <OAuthForm />}

        {authFlow === '2fa' && <p>TODO: 2FA form here</p>}

        <hr />

        <p className="text-center">
          New to Auth Dojo?{' '}
          <Link
            to={routes.signup}
            className="text-primary hover:text-primary-dark focus:text-primary-dark"
          >
            Create an account
          </Link>
        </p>
      </div>

      <DemoCredentials />
    </div>
  );
};

export default LoginPage;
