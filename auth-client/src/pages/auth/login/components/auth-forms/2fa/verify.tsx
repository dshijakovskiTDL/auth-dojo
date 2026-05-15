import clsx from 'clsx';
import { ArrowLeft, RefreshCcw } from 'lucide-react';
import { ElementRef, FormEvent, useRef } from 'react';

import ErrorMessage from '../../../../../../components/forms/error-message';
import SubmitButton from '../../../../../../components/forms/submit-button';
import { useResendCode } from '../../../../../../hooks/2fa/use-resend';
import { useVerify2fa } from '../../../../../../hooks/2fa/use-verify';

type Props = {
  email: string;
  backToLogin: () => void;
};

const TwoFactorVerifyForm = ({ email, backToLogin }: Props) => {
  const verify = useVerify2fa();

  const resend = useResendCode();

  const formRef = useRef<ElementRef<'form'>>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    const data = new FormData(formRef.current);
    const code = data.get('code') as string;

    verify.mutate({ code });
  };

  const resendCode = () => {
    resend.mutate();
  };

  return (
    <div className="grid place-content-center gap-8">
      <div className="space-y-1 text-center">
        <h3>Enter your 2FA code</h3>

        <p>
          Open your email and enter the 6-digit code we sent to{' '}
          <span className="font-semibold">{email}</span>
        </p>
      </div>

      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        className="grid place-items-center gap-5"
      >
        <p>TODO: 2FA Verify code input</p>

        <SubmitButton loading={verify.isPending}>Verify & Sign in</SubmitButton>

        {verify.error && <ErrorMessage>{verify.error.message}</ErrorMessage>}
      </form>

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={backToLogin}
          disabled={verify.isPending || resend.isPending}
          className="text-muted-foreground/90 disabled:bg-muted hover:text-foreground focus-visible:text-foreground flex items-center gap-1 rounded-lg px-1.5 py-2.5 text-sm"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Back to login
        </button>

        <button
          onClick={resendCode}
          disabled={verify.isPending || resend.isPending}
          className="text-muted-foreground/90 disabled:bg-muted hover:text-foreground focus-visible:text-foreground flex items-center gap-1.5 rounded-lg px-1.5 py-2.5 text-sm"
        >
          <RefreshCcw
            size={15}
            aria-hidden="true"
            className={clsx({ 'animate-spin': resend.isPending })}
          />
          Resend code
        </button>
      </div>
    </div>
  );
};

export default TwoFactorVerifyForm;
