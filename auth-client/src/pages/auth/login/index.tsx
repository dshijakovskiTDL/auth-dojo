import clsx from 'clsx';
import { Link } from 'react-router';

import { routes } from '../../../utils/routes';
import AuthPageShell from '../shell';
import AuthFlowDetails from './components/auth-flow-details';
import AuthFlowSwitcher from './components/auth-flow-switch';
import { useAuthFlow } from './components/auth-flow-switch/use-auth-flow';
import TwoFactorForm from './components/auth-forms/2fa';
import LoginForm from './components/auth-forms/credentials';
import OAuthForm from './components/auth-forms/oauth';
import DemoCredentials from './components/demo-credentials';

const LoginPage = () => {
  const { authFlow, subtitle, setAuthFlow } = useAuthFlow();

  return (
    <AuthPageShell>
      <div className="w-full max-w-md space-y-5">
        <div className="shadow-card bg-card border-border-col space-y-4 rounded-2xl border p-4 sm:p-6">
          <div>
            <h2 className="text-2xl leading-relaxed">Sign in</h2>
            <p>{subtitle}</p>
          </div>

          <AuthFlowSwitcher activeTab={authFlow} onChange={setAuthFlow} />

          <AuthFlowDetails authFlow={authFlow} />

          <div className='grid [grid-template-areas:"stack"] *:[grid-area:stack]'>
            <div
              className={clsx(
                'invisible opacity-0 transition-[opacity,visibility] transition-discrete starting:blur-md',
                { 'visible opacity-100': authFlow === 'token' },
              )}
            >
              <LoginForm key="token" authFlow="token" />
            </div>

            <div
              className={clsx(
                'invisible opacity-0 transition-[opacity,visibility] transition-discrete starting:blur-md',
                { 'visible opacity-100': authFlow === 'session' },
              )}
            >
              <LoginForm key="session" authFlow="session" />
            </div>

            <div
              className={clsx(
                'invisible opacity-0 transition-[opacity,visibility] transition-discrete starting:blur-md',
                { 'visible opacity-100': authFlow === 'oauth' },
              )}
            >
              <OAuthForm />
            </div>

            <div
              className={clsx(
                'invisible opacity-0 transition-[opacity,visibility] transition-discrete starting:blur-md',
                { 'visible opacity-100': authFlow === '2fa' },
              )}
            >
              <TwoFactorForm />
            </div>
          </div>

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

        <DemoCredentials authFlow={authFlow} />
      </div>
    </AuthPageShell>
  );
};

export default LoginPage;
