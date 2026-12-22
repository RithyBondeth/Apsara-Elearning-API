import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { EmailService, JwtService } from '@app/common';
import { user } from '@app/database/schemas/user/user.schema';
import {
  createUser,
  openTestDb,
  resetDb,
} from '../../../../../test/db/test-db';
import { UserService } from '../../../../user-service/src/services/user.service';
import type { NotificationService } from '../../../../user-service/src/services/notification.service';
import { AccountDeletionService } from './account-deletion.service';
import type { LoginAttemptsService } from './login-attempts.service';
import { LoginService } from './login.service';
import { PasswordService } from './password.service';
import { REFRESH_GRACE_MS, TokenService } from './token.service';

/**
 * Sessions under the conditions a browser really creates: several refreshes at
 * once, a retry after a lost response, and everything that has to end a
 * session at once. Real rows, real signing, and the real services that revoke.
 */
const { sql, db } = openTestDb();
const PASSWORD = 'correct-horse-battery';
const UNAUTHORIZED = { error: { statusCode: 401 } };

const config = new ConfigService({
  jwt: {
    accessSecret: 'a'.repeat(32),
    refreshSecret: 'b'.repeat(32),
    actionSecret: 'c'.repeat(32),
    refreshExpires: '7d',
    emailExpires: '1h',
    issuer: 'apsara-elearning',
    audience: 'apsara-elearning-web',
  },
  bcrypt: { salt: 4 },
});
const jwt = new JwtService(
  new NestJwtService({
    secret: 'a'.repeat(32),
    signOptions: {
      expiresIn: '15m',
      issuer: 'apsara-elearning',
      audience: 'apsara-elearning-web',
    },
  }),
  config,
);
const attempts = {
  assertNotLockedOut: jest.fn(),
  recordFailure: jest.fn(),
  clear: jest.fn(),
} as unknown as LoginAttemptsService;
const sendPasswordResetEmail = jest.fn().mockResolvedValue({});
const email = {
  sendAccountDeletionEmail: jest.fn().mockResolvedValue({}),
  sendPasswordResetEmail,
} as unknown as EmailService;

const login = new LoginService(db as never, jwt, config, attempts);
const tokens = new TokenService(db as never, jwt, config);
const passwords = new PasswordService(db as never, jwt, email, config);
const deletion = new AccountDeletionService(db as never, email);
const users = new UserService(
  db as never,
  { create: jest.fn() } as unknown as NotificationService,
);

let hash: string;
beforeAll(async () => {
  await resetDb(sql);
  hash = await bcrypt.hash(PASSWORD, 4);
});
afterEach(() => jest.restoreAllMocks());
afterAll(() => sql.end({ timeout: 1 }));

const later = (ms: number) => {
  const now = Date.now() + ms;
  jest.spyOn(Date, 'now').mockReturnValue(now);
};

async function signIn() {
  const account = await createUser(db, { password: hash });
  const { refreshToken } = await login.login({
    email: account.email,
    password: PASSWORD,
  });
  return { account, token: refreshToken };
}

/** A session whose first token was replaced a moment ago. */
async function justRotated() {
  const { account, token: previous } = await signIn();
  const { refreshToken: current } = await tokens.refresh(previous);
  return { account, previous, current };
}

const expectSignedOut = async (...presented: string[]) => {
  for (const token of presented) {
    await expect(tokens.refresh(token)).rejects.toMatchObject(UNAUTHORIZED);
  }
};

describe('a token presented more than once', () => {
  it('gives every concurrent caller the same working session', async () => {
    const { token } = await signIn();
    const pairs = await Promise.all(
      Array.from({ length: 8 }, () => tokens.refresh(token)),
    );

    const issued = new Set(pairs.map((p) => p.refreshToken));
    expect(issued.size).toBe(1);
    expect(issued.has(token)).toBe(false);
    for (const { accessToken } of pairs) {
      await expect(jwt.verifyToken(accessToken)).resolves.toBeDefined();
    }
    await expect(tokens.refresh([...issued][0])).resolves.toBeDefined();
  });

  it('gives a retry the session whose response was lost', async () => {
    const { previous, current } = await justRotated();
    later(REFRESH_GRACE_MS - 2_000);
    const retry = await tokens.refresh(previous);
    expect(retry.refreshToken).toBe(current);
    await expect(tokens.refresh(retry.refreshToken)).resolves.toBeDefined();
  });

  it('is refused after the grace period, without harming the session', async () => {
    const { previous, current } = await justRotated();
    later(REFRESH_GRACE_MS + 1);
    await expectSignedOut(previous);
    await expect(tokens.refresh(current)).resolves.toBeDefined();
  });

  it('is refused once the replacement has itself been replaced', async () => {
    const { previous, current } = await justRotated();
    await tokens.refresh(current);
    await expectSignedOut(previous);
    await expect(tokens.refresh(current)).resolves.toBeDefined();
  });

  it('is refused once it has expired', async () => {
    const { token } = await signIn();
    later(8 * 86_400_000);
    await expectSignedOut(token);
  });
});

describe('the grace period ends at once on', () => {
  it('logout with the current token', async () => {
    const { previous, current } = await justRotated();
    await tokens.logout(current);
    await expectSignedOut(previous, current);
  });

  it('logout with the token that was just replaced', async () => {
    const { previous, current } = await justRotated();
    await tokens.logout(previous);
    await expectSignedOut(previous, current);
  });

  it('logout while refreshes are in flight', async () => {
    for (let round = 0; round < 10; round++) {
      const { token } = await signIn();
      const results = await Promise.allSettled([
        tokens.refresh(token),
        tokens.logout(token),
        tokens.refresh(token),
      ]);
      const issued = results.flatMap((r) =>
        r.status === 'fulfilled' && 'refreshToken' in r.value
          ? [r.value.refreshToken]
          : [],
      );
      await expectSignedOut(token, ...issued);
    }
  });

  it('password change', async () => {
    const { account, previous, current } = await justRotated();
    await passwords.changePassword({
      userId: account.id,
      currentPassword: PASSWORD,
      newPassword: 'another-good-password',
    });
    await expectSignedOut(previous, current);
  });

  it('password reset', async () => {
    const { account, previous, current } = await justRotated();
    sendPasswordResetEmail.mockClear();
    await passwords.forgotPassword({ email: account.email });
    const [, token] = sendPasswordResetEmail.mock.calls[0] as [string, string];
    await passwords.resetPassword({
      token,
      newPassword: 'another-good-password',
    });
    await expectSignedOut(previous, current);
  });

  it('suspension, and stays ended after it is lifted', async () => {
    const admin = await createUser(db, { isAdmin: true });
    const { account, previous, current } = await justRotated();
    await users.adminUpdate(account.id, admin.id, { suspended: true });
    await expectSignedOut(previous, current);
    await users.adminUpdate(account.id, admin.id, { suspended: false });
    await expectSignedOut(previous, current);
  });

  it('an account deletion request', async () => {
    const { account, previous, current } = await justRotated();
    await deletion.request({ userId: account.id, password: PASSWORD });
    await expectSignedOut(previous, current);
  });

  it('removal of the account', async () => {
    const { account, previous, current } = await justRotated();
    await db.delete(user).where(eq(user.id, account.id));
    await expectSignedOut(previous, current);
  });

  it('a new sign-in', async () => {
    const { account, previous, current } = await justRotated();
    const { refreshToken } = await login.login({
      email: account.email,
      password: PASSWORD,
    });
    await expectSignedOut(previous, current);
    await expect(tokens.refresh(refreshToken)).resolves.toBeDefined();
  });
});
