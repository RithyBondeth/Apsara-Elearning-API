import type { Server } from 'node:http';
import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { ThrottlerModule } from '@nestjs/throttler';
import { of } from 'rxjs';
import request from 'supertest';
import {
  buildThrottlerOptions,
  CLIENT_IP_HEADER,
  GatewayThrottlerGuard,
  JwtService,
  PROXY_SECRET_HEADER,
} from '@app/common';
import { AUTH_SERVICE } from '@app/contracts/constants/services/auth-service.constant';
import { AuthController } from './auth.controller';

/**
 * The auth limits as a school meets them: real HTTP, the real guard and real
 * tokens, with only the auth service behind the gateway faked.
 */

const PROXY_SECRET = 's'.repeat(32);
const SCHOOL = '203.0.113.9';
const CLASS_SIZE = 40;

const settings = {
  internalProxySecret: PROXY_SECRET,
  jwt: {
    accessSecret: 'a'.repeat(32),
    refreshSecret: 'b'.repeat(32),
    refreshExpires: '7d',
    issuer: 'apsara-elearning',
    audience: 'apsara-elearning-web',
  },
};

const config = new ConfigService(settings);
const jwt = new JwtService(new NestJwtService({}), config);
/** Signs with a key of its own, as someone inventing user ids would have to. */
const forger = new JwtService(
  new NestJwtService({}),
  new ConfigService({
    ...settings,
    jwt: { ...settings.jwt, refreshSecret: 'x'.repeat(32) },
  }),
);

describe('auth rate limits behind one shared IP', () => {
  let app: INestApplication<Server>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [ThrottlerModule.forRoot(buildThrottlerOptions(null))],
      controllers: [AuthController],
      providers: [
        { provide: AUTH_SERVICE.NAME, useValue: { send: () => of({}) } },
        { provide: ConfigService, useValue: config },
        { provide: JwtService, useValue: jwt },
        { provide: APP_GUARD, useClass: GatewayThrottlerGuard },
      ],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterEach(() => app.close());

  const post = async (path: string, body: object, ip = SCHOOL) => {
    const res = await request(app.getHttpServer())
      .post(`/auth/${path}`)
      .set(PROXY_SECRET_HEADER, PROXY_SECRET)
      .set(CLIENT_IP_HEADER, ip)
      .send(body);
    return res.status;
  };

  /** Sends one request after another and returns how many got each status. */
  const tally = async (count: number, send: (i: number) => Promise<number>) => {
    const seen: Record<number, number> = {};
    for (let i = 0; i < count; i++) {
      const status = await send(i);
      seen[status] = (seen[status] ?? 0) + 1;
    }
    return seen;
  };

  const tokensFor = (count: number, issuer = jwt) =>
    Promise.all(
      Array.from({ length: count }, (_, i) =>
        issuer.generateRefreshToken(`user-${i}`),
      ),
    );

  it('lets a whole class sign in within a minute', async () => {
    await expect(
      tally(CLASS_SIZE, (i) =>
        post('login', { email: `s${i}@example.com`, password: 'pw' }),
      ),
    ).resolves.toEqual({ 200: CLASS_SIZE });
  });

  it('still limits sign-ins from one IP', async () => {
    await expect(
      tally(65, () => post('login', { email: 'a@example.com' })),
    ).resolves.toEqual({ 200: 60, 429: 5 });
  });

  describe.each(['refresh', 'logout'])('/auth/%s', (path) => {
    it('serves a whole class within a minute', async () => {
      const tokens = await tokensFor(CLASS_SIZE);
      await expect(
        tally(CLASS_SIZE, (i) => post(path, { refreshToken: tokens[i] })),
      ).resolves.toEqual({ 200: CLASS_SIZE });
    });

    it('limits one user, on any IP, without touching a classmate', async () => {
      const [user, classmate] = await tokensFor(2);
      await expect(
        tally(25, (i) =>
          post(path, { refreshToken: user }, i % 2 ? SCHOOL : '198.51.100.1'),
        ),
      ).resolves.toEqual({ 200: 20, 429: 5 });
      await expect(post(path, { refreshToken: classmate })).resolves.toBe(200);
    });

    it('counts forged tokens together, whoever they claim to be', async () => {
      const forged = await tokensFor(25, forger);
      await expect(
        tally(25, (i) => post(path, { refreshToken: forged[i] })),
      ).resolves.toEqual({ 200: 20, 429: 5 });
    });

    it('counts a missing or malformed token against the IP', async () => {
      const bodies = [{}, { refreshToken: 1 }, { refreshToken: { id: 'u' } }];
      await expect(
        tally(24, (i) => post(path, bodies[i % bodies.length])),
      ).resolves.toEqual({ 200: 20, 429: 4 });
    });

    it('caps one IP however many real users are behind it', async () => {
      const tokens = await tokensFor(CLASS_SIZE);
      await expect(
        tally(130, (i) => post(path, { refreshToken: tokens[i % CLASS_SIZE] })),
      ).resolves.toEqual({ 200: 120, 429: 10 });
      await expect(
        post(path, { refreshToken: tokens[0] }, '198.51.100.1'),
      ).resolves.toBe(200);
    });

    it('does not let one runaway client use up the class ceiling', async () => {
      const [runaway, ...rest] = await tokensFor(CLASS_SIZE);
      await tally(150, () => post(path, { refreshToken: runaway }));
      await expect(
        tally(rest.length, (i) => post(path, { refreshToken: rest[i] })),
      ).resolves.toEqual({ 200: rest.length });
    });
  });

  it.each([
    ['register', 10],
    ['forgot-password', 5],
    ['reset-password', 5],
    ['resend-verification', 5],
  ])('leaves /auth/%s at %i per minute', async (path, limit) => {
    const seen = await tally(limit + 2, () => post(path, {}));
    expect(seen[429]).toBe(2);
  });
});
