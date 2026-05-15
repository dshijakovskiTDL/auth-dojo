import * as v from 'valibot';
import { createMiddleware } from 'hono/factory';
import { vValidator } from '@hono/valibot-validator';

import { database } from './db';
import { verifyHash } from './utils';
import { ValidationMiddleware } from '.';

export type RegisterUser = v.InferInput<typeof registerSchema>;

const loginSchema = v.object({
  email: v.message(v.pipe(v.string(), v.email()), 'Please enter a valid email'),
  password: v.pipe(v.string()),
});

const registerSchema = v.object({
  name: v.string(),
  ...loginSchema.entries,
});

const validateSignup = vValidator('json', registerSchema, (result, c) => {
  if (!result.success) {
    return c.json({ error: result.issues[0].message }, 400);
  }
});

export type LoginError = { errors: { email?: string; password?: string; form?: string } };

const validateCredentials = createMiddleware<ValidationMiddleware>(async (c, next) => {
  const result = v.safeParse(loginSchema, await c.req.json());
  const loginError: LoginError = { errors: {} };

  if (!result.success) {
    // TODO: Find a cleaner way to map to errors response
    if (result.issues[0].type == 'email') {
      loginError.errors.email = result.issues[0].message;
    } else {
      loginError.errors.form = 'Invalid request';
    }

    return c.json(loginError, 400);
  }

  const { email, password } = result.output;

  // 1. Check if email exists/Get user from DB
  const user = await database.getCredentialsUserByEmail(email);

  if (!user) {
    loginError.errors.email = 'Email is incorrect!';
    return c.json(loginError, 401);
  }

  // 2. Check if password is correct
  const validPassword = await verifyHash(password, user.password!);

  if (!validPassword) {
    loginError.errors.password = 'Password is incorrect!';
    return c.json(loginError, 401);
  }

  // Return user from DB
  c.set('user', database.toAuthUser(user));

  await next();
});

export const middleware = {
  validateSignup,

  validateCredentials,
};
