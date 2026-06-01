import { ArrowRight } from 'lucide-react';
import { ElementRef, FormEvent, useRef, useState } from 'react';

import ErrorMessage from '../../../../components/forms/error-message';
import SubmitButton from '../../../../components/forms/submit-button';
import TextInput from '../../../../components/forms/text-input';
import { useSignup } from '../../../../hooks/use-signup';
import { SignupError } from '../../../../utils/errors';

const SignupForm = () => {
  const { mutate, isPending, error: signupError } = useSignup();
  const emailSignupError = signupError?.message.includes('email')
    ? signupError?.message
    : '';

  const [errors, setErrors] = useState<SignupError>({});

  const formRef = useRef<ElementRef<'form'>>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;
    setErrors({});
    const validationError: SignupError = {};

    const validateField = (field: string, name: keyof typeof validationError) => {
      if (field.trim().length === 0) {
        validationError[name] = `${name[0].toUpperCase() + name.slice(1)} is required`;
      }
    };

    const data = new FormData(formRef.current);

    const name = (data.get('full-name') as string) ?? '';
    validateField(name, 'name');

    const email = (data.get('email') as string) ?? '';
    validateField(email, 'email');

    const password = (data.get('password') as string) ?? '';
    validateField(password, 'password');

    if (Object.keys(validationError).length > 0) {
      setErrors(validationError);
      return;
    }

    mutate({ name, email, password });
  };

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="pb-2">
      <TextInput
        required
        name="full-name"
        label="Full name"
        type="text"
        placeholder="Kenji Watanabe"
        autoComplete="name"
        disabled={isPending}
        error={errors.name}
      />

      <TextInput
        required
        name="email"
        label="Email"
        type="email"
        placeholder="you@company.com"
        autoComplete="email"
        disabled={isPending}
        error={errors.email || emailSignupError}
      />

      <TextInput
        required
        name="password"
        label="Password"
        type="password"
        placeholder="Create a password"
        autoComplete="current-password"
        disabled={isPending}
        error={errors.password}
      />

      <div className="pt-1.5">
        <SubmitButton loading={isPending}>
          Create Account <ArrowRight size={18} />
        </SubmitButton>

        {signupError && !signupError.message.includes('email') && (
          <ErrorMessage>{signupError.message}</ErrorMessage>
        )}
      </div>
    </form>
  );
};

export default SignupForm;
