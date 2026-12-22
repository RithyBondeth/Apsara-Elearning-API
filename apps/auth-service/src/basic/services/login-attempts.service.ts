import { createHash } from 'crypto';
import { Injectable, Logger } from '@nestjs/common';
import { RedisService, RpcTooManyRequestsException } from '@app/common';

/** Failed attempts allowed per email before the account is locked out. */
export const MAX_FAILED_ATTEMPTS = 10;
/**
 * How long the lockout — and the counter behind it — lasts, measured from the
 * most recent failed attempt (see RedisService.incr).
 */
export const LOCKOUT_SECONDS = 15 * 60;
/** Most emails tracked in memory at once, so junk addresses can't exhaust it. */
export const MAX_TRACKED_IN_MEMORY = 10_000;

/**
 * Per-email lockout for credential stuffing.
 *
 * The gateway's rate limiter buckets by IP, which an attacker distributes
 * around; this counts failures against the account being targeted instead, so
 * a stuffing run is capped no matter how many source addresses it uses.
 *
 * Only *failed* attempts count and a success clears the counter, so a learner
 * who mistypes their password a few times is never locked out by their own
 * successful logins.
 *
 * When Redis is unconfigured or refuses a write, failures are counted in this
 * process's memory instead — as the throttler does without Redis. That count is
 * per instance and lost on restart, but the gateway's per-IP login limit is
 * sized for a classroom and is no defence on its own.
 */
@Injectable()
export class LoginAttemptsService {
  private readonly logger = new Logger(LoginAttemptsService.name);

  /** Oldest failure first, which is also the order the entries expire in. */
  private readonly memory = new Map<
    string,
    { count: number; expiresAt: number }
  >();

  constructor(private readonly redis: RedisService) {}

  /** Emails are PII; key on a digest so they never sit in Redis in the clear. */
  private keyFor(email: string): string {
    const digest = createHash('sha256')
      .update(email.trim().toLowerCase())
      .digest('hex');
    return this.redis.key('auth', 'login-failures', digest);
  }

  /** Throws 429 when this email has already burned through its attempts. */
  async assertNotLockedOut(email: string): Promise<void> {
    const key = this.keyFor(email);
    const shared = (await this.redis.get<number>(key)) ?? 0;
    if (Math.max(shared, this.countInMemory(key)) >= MAX_FAILED_ATTEMPTS) {
      throw new RpcTooManyRequestsException(
        'Too many failed sign-in attempts. Please try again later.',
      );
    }
  }

  async recordFailure(email: string): Promise<void> {
    const key = this.keyFor(email);
    const count =
      (await this.redis.incr(key, LOCKOUT_SECONDS)) ??
      this.incrementInMemory(key);
    if (count === MAX_FAILED_ATTEMPTS) {
      // Deliberately no email in the log line — the digest is enough to
      // correlate, and support can hash an address to match it.
      this.logger.warn(
        `Login lockout triggered after ${count} failures (${key})`,
      );
    }
  }

  async clear(email: string): Promise<void> {
    const key = this.keyFor(email);
    this.memory.delete(key);
    await this.redis.del(key);
  }

  private countInMemory(key: string): number {
    const entry = this.memory.get(key);
    return entry && entry.expiresAt > Date.now() ? entry.count : 0;
  }

  private incrementInMemory(key: string): number {
    const now = Date.now();
    const count = this.countInMemory(key) + 1;
    // Re-inserting moves the entry to the end, keeping the map in expiry order.
    this.memory.delete(key);
    this.memory.set(key, { count, expiresAt: now + LOCKOUT_SECONDS * 1000 });

    for (const [oldest, { expiresAt }] of this.memory) {
      if (expiresAt > now && this.memory.size <= MAX_TRACKED_IN_MEMORY) break;
      this.memory.delete(oldest);
    }
    return count;
  }
}
