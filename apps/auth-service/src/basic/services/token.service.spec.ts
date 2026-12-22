import { hashRefreshToken, JwtService } from '@app/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { REFRESH_GRACE_MS, TokenService } from './token.service';

/**
 * The refresh flow is the whole session-security surface: a stale or forged
 * token must never mint a new pair, while one replaced moments ago still leads
 * to its replacement. These tests pin every branch of that check;
 * token.service.int-spec.ts races real requests against Postgres.
 */

const VALID = 'valid-refresh-token';

/** Chainable Drizzle stand-in for one select and one update-with-returning. */
function fakeDb(opts: { selectRows?: unknown[]; rotatedRows?: unknown[] }) {
  return {
    select: () => {
      const node: Record<string, unknown> = {};
      for (const m of ['from', 'where', 'limit']) node[m] = () => node;
      node.then = (
        res: (v: unknown) => unknown,
        rej: (r: unknown) => unknown,
      ) => Promise.resolve(opts.selectRows ?? []).then(res, rej);
      return node;
    },
    update: () => {
      const node: Record<string, unknown> = {};
      node.set = () => node;
      node.where = () => node;
      node.returning = () => Promise.resolve(opts.rotatedRows ?? []);
      node.then = (
        res: (v: unknown) => unknown,
        rej: (r: unknown) => unknown,
      ) => Promise.resolve(undefined).then(res, rej);
      return node;
    },
  };
}

function jwt(overrides: Record<string, jest.Mock> = {}) {
  return {
    verifyRefreshToken: jest
      .fn()
      .mockResolvedValue({ id: 'u1', type: 'refresh' }),
    generateToken: jest.fn().mockResolvedValue('new-access'),
    deriveNextRefreshToken: jest.fn().mockResolvedValue('new-refresh'),
    ...overrides,
  } as unknown as JwtService;
}

const config = { get: () => '7d' } as unknown as ConfigService;

function verifiedUser(overrides: Record<string, unknown> = {}) {
  return {
    id: 'u1',
    email: 'a@b.com',
    isAdmin: false,
    isEmailVerified: true,
    refreshToken: hashRefreshToken(VALID),
    refreshTokenExpiresAt: new Date(Date.now() + 60_000),
    ...overrides,
  };
}

const UNAUTHORIZED = { error: { statusCode: 401 } };

describe('TokenService.refresh', () => {
  it('rotates and returns a fresh token pair for a valid token', async () => {
    const db = fakeDb({
      selectRows: [verifiedUser()],
      rotatedRows: [{ id: 'u1' }],
    });
    const service = new TokenService(db as never, jwt(), config);

    const result = await service.refresh(VALID);

    expect(result.accessToken).toBe('new-access');
    expect(result.refreshToken).toBe('new-refresh');
  });

  it('persists the digest of the new refresh token, never the raw token', async () => {
    const setSpy = jest.fn().mockReturnThis();
    const db = {
      select: () => {
        const node: Record<string, unknown> = {};
        for (const m of ['from', 'where', 'limit']) node[m] = () => node;
        node.then = (res: (v: unknown) => unknown) =>
          Promise.resolve([verifiedUser()]).then(res);
        return node;
      },
      update: () => ({
        set: (v: unknown) => {
          setSpy(v);
          return {
            where: () => ({ returning: () => Promise.resolve([{ id: 'u1' }]) }),
          };
        },
      }),
    };

    await new TokenService(db as never, jwt(), config).refresh(VALID);

    const stored = setSpy.mock.calls[0][0] as { refreshToken: string };
    expect(stored.refreshToken).toBe(hashRefreshToken('new-refresh'));
    expect(stored.refreshToken).not.toBe('new-refresh');
  });

  it('rejects a token whose signature does not verify', async () => {
    const db = fakeDb({ selectRows: [verifiedUser()] });
    const service = new TokenService(
      db as never,
      jwt({
        verifyRefreshToken: jest.fn().mockRejectedValue(new Error('bad')),
      }),
      config,
    );
    await expect(service.refresh('nope')).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects when no user matches the token subject', async () => {
    const db = fakeDb({ selectRows: [] });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects when the stored digest does not match the presented token', async () => {
    const db = fakeDb({
      selectRows: [
        verifiedUser({ refreshToken: hashRefreshToken('some-other-token') }),
      ],
    });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects an expired stored refresh token', async () => {
    const db = fakeDb({
      selectRows: [
        verifiedUser({ refreshTokenExpiresAt: new Date(Date.now() - 1) }),
      ],
    });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects a user whose email is not verified', async () => {
    const db = fakeDb({
      selectRows: [verifiedUser({ isEmailVerified: false })],
    });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects a user an admin has suspended', async () => {
    const db = fakeDb({
      selectRows: [verifiedUser({ suspendedAt: new Date() })],
      rotatedRows: [{ id: 'u1' }],
    });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects a user whose account deletion is pending', async () => {
    const db = fakeDb({
      selectRows: [verifiedUser({ deletionRequestedAt: new Date() })],
      rotatedRows: [{ id: 'u1' }],
    });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects when the compare-and-swap loses and the session is not a replacement of this token', async () => {
    // The row changed under us, and what it holds now is unrelated.
    const db = fakeDb({ selectRows: [verifiedUser()], rotatedRows: [] });
    const service = new TokenService(db as never, jwt(), config);
    await expect(service.refresh(VALID)).rejects.toMatchObject(UNAUTHORIZED);
  });
});

describe('TokenService.refresh grace period', () => {
  const NOW = Date.parse('2026-12-22T08:00:00.400Z');
  const settings = new ConfigService({
    jwt: {
      accessSecret: 'a'.repeat(32),
      refreshSecret: 'b'.repeat(32),
      refreshExpires: '7d',
      issuer: 'apsara-elearning',
      audience: 'apsara-elearning-web',
    },
  });
  const realJwt = new JwtService(
    new NestJwtService({
      secret: 'a'.repeat(32),
      signOptions: {
        expiresIn: '15m',
        issuer: 'apsara-elearning',
        audience: 'apsara-elearning-web',
      },
    }),
    settings,
  );

  // Only the clock: fake timers would also stall the signing callbacks.
  const setNow = (now: number) => jest.spyOn(Date, 'now').mockReturnValue(now);
  beforeEach(() => setNow(NOW));
  afterEach(() => jest.restoreAllMocks());

  /** Rotates a new session's token once and returns the row it leaves. */
  async function rotatedOnce() {
    const previous = await realJwt.generateRefreshToken('u1');
    const set = jest.fn();
    const db = {
      ...fakeDb({
        selectRows: [
          verifiedUser({ refreshToken: hashRefreshToken(previous) }),
        ],
      }),
      update: () => ({
        set: (changes: Record<string, unknown>) => {
          set(changes);
          return {
            where: () => ({ returning: () => Promise.resolve([{ id: 'u1' }]) }),
          };
        },
      }),
    };
    const first = await new TokenService(
      db as never,
      realJwt,
      settings,
    ).refresh(previous);
    const row = verifiedUser(set.mock.calls[0][0] as Record<string, unknown>);
    return { previous, current: first.refreshToken, row };
  }

  const refreshAgainst = (row: unknown, token: string) =>
    new TokenService(
      fakeDb({ selectRows: [row] }) as never,
      realJwt,
      settings,
    ).refresh(token);

  it('stores the same expiry the token itself carries', async () => {
    const { current, row } = await rotatedOnce();
    const { exp } = await realJwt.verifyRefreshToken(current);
    expect(row.refreshTokenExpiresAt.getTime()).toBe(exp! * 1000);
  });

  it('returns the same replacement to a token that was just replaced', async () => {
    const { previous, current, row } = await rotatedOnce();
    setNow(NOW + REFRESH_GRACE_MS - 1_000);
    const again = await refreshAgainst(row, previous);
    expect(again.refreshToken).toBe(current);
  });

  it('rejects the replaced token once the grace period is over', async () => {
    const { previous, row } = await rotatedOnce();
    setNow(NOW + REFRESH_GRACE_MS + 1);
    await expect(refreshAgainst(row, previous)).rejects.toMatchObject(
      UNAUTHORIZED,
    );
  });

  it.each([
    ['the session was cleared', { refreshToken: null }],
    ['a newer session replaced it', { refreshToken: hashRefreshToken('x') }],
    ['the account was suspended', { suspendedAt: new Date(NOW) }],
    ['deletion was requested', { deletionRequestedAt: new Date(NOW) }],
  ])('ends at once when %s', async (_reason, change) => {
    const { previous, row } = await rotatedOnce();
    await expect(
      refreshAgainst({ ...row, ...change }, previous),
    ).rejects.toMatchObject(UNAUTHORIZED);
  });

  it('rejects a different token of the same user', async () => {
    const { row } = await rotatedOnce();
    const other = await realJwt.generateRefreshToken('u1');
    await expect(refreshAgainst(row, other)).rejects.toMatchObject(
      UNAUTHORIZED,
    );
  });
});

describe('TokenService.logout', () => {
  /** One stored row, and what the update was asked to write. */
  function logoutDb(row: Record<string, unknown>) {
    const set = jest.fn();
    return {
      set,
      db: {
        ...fakeDb({ selectRows: [row] }),
        update: () => ({
          set: (changes: unknown) => {
            set(changes);
            return {
              where: () => ({
                returning: () => Promise.resolve([{ id: 'u1' }]),
              }),
            };
          },
        }),
      },
    };
  }
  const CLEARED = { refreshToken: null, refreshTokenExpiresAt: null };

  it('clears the stored refresh token', async () => {
    const { db, set } = logoutDb(verifiedUser());
    const result = await new TokenService(db as never, jwt(), config).logout(
      VALID,
    );
    expect(result.message).toMatch(/logged out/i);
    expect(set).toHaveBeenCalledWith(CLEARED);
  });

  it('leaves the session alone for a token that does not belong to it', async () => {
    const { db, set } = logoutDb(
      verifiedUser({ refreshToken: hashRefreshToken('some-other-token') }),
    );
    await new TokenService(db as never, jwt(), config).logout(VALID);
    expect(set).not.toHaveBeenCalled();
  });

  it('is idempotent and never throws on an invalid token', async () => {
    const { db, set } = logoutDb(verifiedUser());
    const service = new TokenService(
      db as never,
      jwt({
        verifyRefreshToken: jest.fn().mockRejectedValue(new Error('bad')),
      }),
      config,
    );
    await expect(service.logout('garbage')).resolves.toMatchObject({
      message: expect.stringMatching(/logged out/i),
    });
    expect(set).not.toHaveBeenCalled();
  });
});
