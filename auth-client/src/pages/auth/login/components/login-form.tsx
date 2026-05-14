import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

import TextInput from '../../../../components/forms/text-input';
import { AuthFlowType } from '../../../../utils/types';

type Props = {
  authFlow: AuthFlowType;
};

const LoginForm = ({ authFlow }: Props) => {
  // TODO: Implement minor form validation
  // TODO: Log in for JWT/Session flows

  const submitLabel = authFlow === 'token' ? 'Sign in with JWT' : 'Sign in with Session';

  return (
    <form noValidate className="pb-2">
      <TextInput name="email" label="Email" type="email" placeholder="you@company.com" />

      <div className="relative mb-8">
        <Link
          to="#"
          className="text-primary hover:text-primary-dark focus:text-primary-dark absolute top-0 right-0 translate-y-1/2 text-xs"
        >
          Forgot password?
        </Link>

        <TextInput
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
      </div>

      <button
        type="submit"
        className="bg-primary! hover:bg-primary-dark focus-visible:bg-primary-dark flex w-full items-center justify-center gap-2"
      >
        {submitLabel} <ArrowRight size={18} />
      </button>
    </form>
  );
};

export default LoginForm;
