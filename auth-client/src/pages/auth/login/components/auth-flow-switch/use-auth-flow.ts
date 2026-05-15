import { useState } from 'react';
import { useLocation } from 'react-router';

import { AuthFlowType, authFlowTypes } from '../../../../../utils/types';

const SUBTITLES: Record<AuthFlowType, string> = {
  token: 'Access + Refresh JWT token cookie flow',
  session: 'Server-side session cookie flow',
  oauth: 'Delegated auth via OAuth 2.0',
  '2fa': 'Two-factor authentication via email flow',
};

export const useAuthFlow = () => {
  const location = useLocation();
  const authFlowHash = location.hash.slice(1) as AuthFlowType;
  const defaultAuthFlow = (sessionStorage.getItem('authFlow') as AuthFlowType) ?? 'token';

  const [authFlow, setFlow] = useState<AuthFlowType>(
    authFlowTypes.includes(authFlowHash) ? authFlowHash : defaultAuthFlow,
  );

  const setAuthFlow = (flow: AuthFlowType) => {
    sessionStorage.setItem('authFlow', flow);
    setFlow(flow);
  };

  const subtitle = SUBTITLES[authFlow];

  return { authFlow, setAuthFlow, subtitle };
};
