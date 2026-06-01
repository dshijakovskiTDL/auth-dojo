import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { showRoutes } from 'hono/dev';

import { redis } from './routers/shared/redis';
import { tokensRouter } from './routers/token-router';
import { sessionRouter } from './routers/session-router';
import { oAuthRouter } from './routers/oauth-router';
import { middleware } from './routers/shared/middleware';
import { database } from './routers/shared/db';
import { twoFactorRouter } from './routers/2fa-router';

import { env } from './env';
import { demoCredentials } from './db/demo-credentials';

const app = new Hono();

app.use(cors({ origin: [env.FRONTEND_URL], credentials: true }));

app.get('/', (c) => {
  return c.json({ message: 'Hello from the Auth Dojo API!' });
});

app.get('/demo-credentials', (c) => {
  return c.json(demoCredentials);
});

app.post('/signup', middleware.validateSignup, async (c) => {
  const userData = c.req.valid('json');

  try {
    await database.registerCredentialsUser(userData);

    return c.json({ ok: true });
  } catch (e) {
    console.error(e);

    return c.json({ error: 'Failed to register user!' }, 500);
  }
});

app.route('/token', tokensRouter);

app.route('/session', sessionRouter);

app.route('/oauth', oAuthRouter);

app.route('/2fa', twoFactorRouter);

app.get('/health', async (c) => {
  try {
    await redis.send('PING', []);
    return c.json({ status: 'ok' });
  } catch {
    return c.json({ status: 'error' }, 500);
  }
});

if (env.BUN_ENV === 'development') {
  console.info(showRoutes(app, { verbose: true }));
}

export default {
  port: env.PORT,
  fetch: app.fetch,
};
