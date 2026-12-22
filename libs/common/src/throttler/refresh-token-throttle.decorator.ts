import { applyDecorators, SetMetadata } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

export const REFRESH_TOKEN_THROTTLE = 'throttler:refresh-token';

export interface IRefreshTokenThrottle {
  /** Requests per window for one user — or for one IP when the token is bad. */
  limit: number;
  /** Requests per window for one IP, summed over every user behind it. */
  ipLimit: number;
  ttl: number;
}

/**
 * Limits a route whose caller is identified by the `refreshToken` in its body
 * rather than by an access token. A classroom shares one public IP, so counting
 * these by IP alone would sign students out whenever a class renews together.
 * Enforced by GatewayThrottlerGuard.
 */
export const ThrottleByRefreshToken = (options: IRefreshTokenThrottle) =>
  applyDecorators(
    SetMetadata(REFRESH_TOKEN_THROTTLE, options),
    Throttle({ default: { limit: options.limit, ttl: options.ttl } }),
  );
