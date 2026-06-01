type LoginErrorResponse = {
  errors: { email?: string; password?: string; form?: string };
};

export class LoginError {
  errors: LoginErrorResponse['errors'];

  constructor({ errors }: LoginErrorResponse) {
    this.errors = errors;
  }
}

export type SignupError = {
  name?: string;
  email?: string;
  password?: string;
  form?: string;
};
