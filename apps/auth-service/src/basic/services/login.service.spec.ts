import * as bcrypt from 'bcrypt';
import { JwtService, RedisService } from '@app/common';
import { ConfigService } from '@nestjs/config';
import { LoginService } from './login.service';
import {
  LoginAttemptsService,
  MAX_FAILED_ATTEMPTS,
} from './login-attempts.service';

/**
 * Account-state gates on login. Credential checks and lockout live in
 * login-attempts.service.spec; these pin what a *correct* password still
 * can't get past, and that nothing is issued when it can't.
 */

const PASSWORD = 'correct-horse';
let passwordHash: string;
beforeAll(async () => {
  passwordHash = await bcrypt.hash(PASSWORD, 4);
});

function fakeDb(found: unknown) {
  const update = jest.fn(() => ({
    set: () => ({ where: () => Promise.resolve(undefined) }),
  }));
  return {
    db: {
      select: () => {
        const node: Record<string, unknown> = {};
        for (const m of ['from', 'where', 'limit']) node[m] = () => node;
        node.then = (
          res: (v: unknown) => unknown,
          rej: (r: unknown) => unknown,
        ) => Promise.resolve(found ? [found] : []).then(res, rej);
        return node;
      },
      update,
    },
    update,
  };
}

const jwt = () =>
  ({
    generateToken: jest.fn().mockResolvedValue('access'),
    generateRefreshToken: jest.fn().mockResolvedValue('refresh'),
  }) as unknown as JwtService;

const attempts = {
  assertNotLockedOut: jest.fn().mockResolvedValue(undefined),
  recordFailure: jest.fn().mockResolvedValue(undefined),
  clear: jest.fn().mockResolvedValue(undefined),
} as unknown as LoginAttemptsService;

const config = { get: () => '7d' } as unknown as ConfigService;

const account = (over: Record<string, unknown> = {}) => ({
  id: 'u1',
  email: 'a@b.com',
  password: passwordHash,
  isAdmin: false,
  isEmailVerified: true,
  suspendedAt: null,
  ...over,
});

describe('LoginService.login account state', () => {
  it('logs in an active, verified account', async () => {
    const { db, update } = fakeDb(account());
    const service = new LoginService(db as never, jwt(), config, attempts);
    const res = await service.login({ email: 'a@b.com', password: PASSWORD });
    expect(res.accessToken).toBe('access');
    expect(update).toHaveBeenCalled();
  });

  it('refuses a suspended account with 403 and issues nothing', async () => {
    const generateToken = jest.fn().mockResolvedValue('access');
    const tokens = {
      generateToken,
      generateRefreshToken: jest.fn(),
    } as unknown as JwtService;
    const { db, update } = fakeDb(account({ suspendedAt: new Date() }));
    const service = new LoginService(db as never, tokens, config, attempts);

    await expect(
      service.login({ email: 'a@b.com', password: PASSWORD }),
    ).rejects.toMatchObject({
      error: { statusCode: 403, message: 'Account suspended' },
    });
    expect(generateToken).not.toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });

  it('cancels a pending account deletion by signing in', async () => {
    const set = jest.fn();
    const { db } = fakeDb(account({ deletionRequestedAt: new Date() }));
    (db as { update: unknown }).update = () => ({
      set: (v: unknown) => {
        set(v);
        return { where: () => Promise.resolve(undefined) };
      },
    });
    const service = new LoginService(db as never, jwt(), config, attempts);

    const res = await service.login({ email: 'a@b.com', password: PASSWORD });

    expect(res.deletionCancelled).toBe(true);
    expect(set).toHaveBeenCalledWith(
      expect.objectContaining({ deletionRequestedAt: null }),
    );
  });

  it('does not flag a normal sign-in as a cancelled deletion', async () => {
    const { db } = fakeDb(account());
    const service = new LoginService(db as never, jwt(), config, attempts);
    const res = await service.login({ email: 'a@b.com', password: PASSWORD });
    expect(res.deletionCancelled).toBeUndefined();
  });

  it('does not reveal suspension to a wrong password', async () => {
    const { db } = fakeDb(account({ suspendedAt: new Date() }));
    const service = new LoginService(db as never, jwt(), config, attempts);
    await expect(
      service.login({ email: 'a@b.com', password: 'wrong' }),
    ).rejects.toMatchObject({ error: { statusCode: 401 } });
  });
});

describe('LoginService.login password guessing', () => {
  const build = (found: unknown) =>
    new LoginService(
      fakeDb(found).db as never,
      jwt(),
      config,
      new LoginAttemptsService(new RedisService(null)),
    );
  const statusOf = (attempt: Promise<unknown>) =>
    attempt.then(
      () => 200,
      (e: { error: { statusCode: number } }) => e.error.statusCode,
    );

  it.each([
    ['a real account', () => account()],
    ['an unknown email', () => null],
  ])(
    'does not let parallel guesses at %s outrun the lockout',
    async (_, of) => {
      const service = build(of());

      // All sent before any has failed, so every one passes the first check.
      const statuses = await Promise.all(
        Array.from({ length: 60 }, () =>
          statusOf(service.login({ email: 'a@b.com', password: 'wrong' })),
        ),
      );

      // A few compares finish side by side, so allow for one thread pool's worth.
      const answered = statuses.filter((status) => status === 401).length;
      expect(answered).toBeGreaterThanOrEqual(MAX_FAILED_ATTEMPTS);
      expect(answered).toBeLessThan(MAX_FAILED_ATTEMPTS + 10);
      expect(
        await statusOf(service.login({ email: 'a@b.com', password: PASSWORD })),
      ).toBe(429);
    },
    60_000,
  );
});
