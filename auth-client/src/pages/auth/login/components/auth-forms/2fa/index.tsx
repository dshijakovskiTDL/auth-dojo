import { useState } from 'react';

import TwoFactorLoginForm from './login';
import TwoFactorVerifyForm from './verify';

const TwoFactorForm = () => {
  const [mode, setMode] = useState<'login' | 'verify'>('login');
  const [email, setEmail] = useState('demo@auth-dojo.com');

  const onLoginSuccess = (userEmail: string) => {
    setMode('verify');
    setEmail(userEmail);
  };

  const backToLogin = () => {
    setMode('login');
    setEmail('');
  };

  if (mode === 'login') {
    return <TwoFactorLoginForm onSuccess={onLoginSuccess} />;
  }

  if (mode === 'verify') {
    return <TwoFactorVerifyForm email={email} backToLogin={backToLogin} />;
  }

  throw new Error(`Invalid 2fa form mode: ${mode}`);
};

export default TwoFactorForm;
