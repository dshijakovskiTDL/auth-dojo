import { Link } from 'react-router';

import { routes } from '../../../utils/routes';

const SignupPage = () => {
  return (
    <div className="w-full max-w-md space-y-6">
      <div className="shadow-card bg-card border-border-col space-y-6 rounded-2xl border p-4 sm:p-8">
        <div>
          <h2 className="text-2xl leading-relaxed">Create your account</h2>
          <p>Join the Dojo of Authentication</p>
        </div>

        <p>TODO: Sign up form here</p>

        <hr />

        <p className="text-center">
          Already have an account?{' '}
          <Link
            to={routes.login}
            className="text-primary hover:text-primary-dark focus:text-primary-dark"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
