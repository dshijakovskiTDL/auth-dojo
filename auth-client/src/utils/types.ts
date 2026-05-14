export const authFlowTypes = ['token', 'session', 'oauth', '2fa'] as const;
export type AuthFlowType = (typeof authFlowTypes)[number];

export type LoginUser = {
  email: string;
  firstName: string;
  lastName: string;
  publicId: string;
  avatarUrl: string | null;
};
