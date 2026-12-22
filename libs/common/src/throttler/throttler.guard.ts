import { ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';
import type {
  ThrottlerModuleOptions,
  ThrottlerRequest,
  ThrottlerStorage,
} from '@nestjs/throttler';
import { JwtService } from '../jwt/jwt.service';
import { resolveClientIp, type IRequestLike } from './client-ip';
import {
  REFRESH_TOKEN_THROTTLE,
  type IRefreshTokenThrottle,
} from './refresh-token-throttle.decorator';

/**
 * Rate limiting that survives the BFF.
 *
 * The stock guard buckets by socket IP. Every browser request arrives through
 * the web app's server-side proxy, so that IP is identical for the whole user
 * base — one student loading a busy page would spend everyone's budget, and the
 * 5/min auth limits would cap the entire platform at 5 logins per minute.
 *
 * Three trackers instead:
 * - Authenticated calls bucket by user id, taken from a *verified* access token
 *   so it can't be forged to escape a limit.
 * - Refresh and logout bucket by user id too, taken from the *verified* refresh
 *   token in the body, with a ceiling per client IP on top — see
 *   `ThrottleByRefreshToken`.
 * - Anonymous calls (login, register, public catalog) bucket by the client IP
 *   the BFF declares — see `resolveClientIp`.
 */
@Injectable()
export class GatewayThrottlerGuard extends ThrottlerGuard {
  private readonly proxySecret?: string;

  constructor(
    options: ThrottlerModuleOptions,
    storageService: ThrottlerStorage,
    reflector: Reflector,
    private readonly jwt: JwtService,
    config: ConfigService,
  ) {
    super(options, storageService, reflector);
    this.proxySecret = config.get<string>('internalProxySecret') || undefined;
  }

  protected async getTracker(
    req: Record<string, any>,
    context?: ExecutionContext,
  ): Promise<string> {
    const request = req as IRequestLike;
    const userId =
      context && this.refreshTokenThrottleOf(context)
        ? await this.refreshTokenUserIdOf(req)
        : await this.userIdOf(request);
    return userId ? `user:${userId}` : this.ipTracker(request);
  }

  /**
   * Adds the per-IP ceiling on refresh-token routes. It is counted second, so
   * requests already refused for one user (or for bad tokens) don't use up the
   * allowance of everyone else behind the same IP.
   */
  protected async handleRequest(props: ThrottlerRequest): Promise<boolean> {
    const allowed = await super.handleRequest(props);
    const rule = this.refreshTokenThrottleOf(props.context);
    if (!allowed || !rule) return allowed;

    return super.handleRequest({
      ...props,
      limit: rule.ipLimit,
      getTracker: (req) => `ceiling:${this.ipTracker(req)}`,
    });
  }

  private ipTracker(req: IRequestLike): string {
    return `ip:${resolveClientIp(req, this.proxySecret)}`;
  }

  private refreshTokenThrottleOf(
    context: ExecutionContext,
  ): IRefreshTokenThrottle | undefined {
    return this.reflector.get<IRefreshTokenThrottle | undefined>(
      REFRESH_TOKEN_THROTTLE,
      context.getHandler(),
    );
  }

  /** Runs before validation, so the body can still be any shape at all. */
  private async refreshTokenUserIdOf(
    req: Record<string, any>,
  ): Promise<string | null> {
    const token = (req.body as { refreshToken?: unknown } | undefined)
      ?.refreshToken;
    if (typeof token !== 'string') return null;

    try {
      return (await this.jwt.verifyRefreshToken(token)).id;
    } catch {
      return null;
    }
  }

  /**
   * Global guards run before route guards, so `req.user` isn't populated yet —
   * the token is verified here instead. An invalid or expired token simply
   * falls through to IP bucketing.
   */
  private async userIdOf(req: IRequestLike): Promise<string | null> {
    const header = req.headers?.authorization;
    const raw = Array.isArray(header) ? header[0] : header;
    if (typeof raw !== 'string' || !raw.startsWith('Bearer ')) return null;

    try {
      const payload = await this.jwt.verifyToken(raw.slice(7).trim());
      return payload.id;
    } catch {
      return null;
    }
  }
}
