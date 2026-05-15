import { PropsWithChildren } from 'react';

import AuthDojoLogo from '../../components/ui/logo';

const AuthPageShell = ({ children }: PropsWithChildren) => {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr_auto]">
      <header className="container flex w-full items-center justify-between py-4">
        <AuthDojoLogo />

        <p className="hidden items-center gap-2 sm:flex">
          Interactive Auth flow demos{' '}
          <span
            aria-hidden="true"
            className="bg-primary inline-block size-1.5 animate-pulse rounded-full"
          ></span>
        </p>
      </header>

      <main className="container grid place-items-center gap-2">{children}</main>

      <footer className="container py-4 text-center">
        <p className="text-pretty">
          Auth Dojo — demonstration purposes only. No real user data is stored.
        </p>
      </footer>
    </div>
  );
};

export default AuthPageShell;
