import { ArrowRight } from 'lucide-react';
import { ElementRef, FormEvent, useRef } from 'react';
import { Link } from 'react-router';

import ErrorMessage from '../../../../../components/forms/error-message';
import SubmitButton from '../../../../../components/forms/submit-button';
import TextInput from '../../../../../components/forms/text-input';
import { useLogin } from '../../../../../hooks/use-login';
import { AuthFlowType } from '../../../../../utils/types';

type Props = {
  authFlow: AuthFlowType;
};

const LoginForm = ({ authFlow }: Props) => {
  const { mutate, isPending, error } = useLogin(authFlow);

  const formRef = useRef<ElementRef<'form'>>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    const data = new FormData(formRef.current);
    const email = data.get('email') as string;
    const password = data.get('password') as string;

    mutate({ email, password });
  };

  const submitLabel = authFlow === 'token' ? 'Sign in with JWT' : 'Sign in with Session';

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="pb-2">
      <TextInput
        name="email"
        label="Email"
        type="email"
        placeholder="you@company.com"
        autoComplete="email"
        disabled={isPending}
        error={error?.errors.email}
      />

      <div className="relative mb-8">
        {/* TODO: Implement Forgot password flow */}
        <Link
          to="#"
          className="text-primary hover:text-primary-dark focus:text-primary-dark absolute top-0 right-0 translate-y-0.5 text-sm"
        >
          Forgot password?
        </Link>

        <TextInput
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={isPending}
          error={error?.errors.password}
        />
      </div>

      <SubmitButton loading={isPending}>
        {submitLabel} <ArrowRight size={18} />
      </SubmitButton>

      {error?.errors.form && <ErrorMessage>{error.errors.form}</ErrorMessage>}
    </form>
  );
};

export default LoginForm;
