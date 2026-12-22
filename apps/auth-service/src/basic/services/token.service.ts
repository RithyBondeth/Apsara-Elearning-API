import { Inject, Injectable, Logger } from '@nestjs/common';
import { ITokenService } from '@app/contracts';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { user } from '@app/database/schemas/user/user.schema';
import { and, eq } from 'drizzle-orm';
import { ConfigService } from '@nestjs/config';
import { DRIZZLE, MessageResponseDTO, LoginResponseDTO } from '@app/contracts';
import {
  hashRefreshToken,
  IJWTPayload,
  JwtService,
  RpcUnauthorizedException,
} from '@app/common';
import ms, { StringValue } from 'ms';

type UserRow = typeof user.$inferSelect;

/** How long a token that was just replaced still leads to its replacement. */
export const REFRESH_GRACE_MS = 60_000;

/** Logout attempts when refreshes keep replacing the token underneath it. */
const LOGOUT_ATTEMPTS = 3;

/**
 * Refresh-token rotation that tolerates a repeated token.
 *
 * One page can send several refreshes with the same token, and a lost response
 * makes the browser retry with the old one. Rejecting those would sign out a
 * learner whose session is fine, so for REFRESH_GRACE_MS the token that was
 * just replaced returns the same replacement the first caller got.
 *
 * Only hashes are stored. The replacement is therefore derived from the token
 * it replaces (JwtService.deriveNextRefreshToken) and derived again on a
 * repeat; it counts only if it hashes to what the row holds now. That one
 * comparison is also what ends the grace period early: signing in, logging out,
 * a new password, suspension and account deletion all replace or clear the
 * stored hash, and so does the next rotation.
 */
@Injectable()
export class TokenService implements ITokenService {
  private readonly logger = new Logger(TokenService.name);

  constructor(
    @Inject(DRIZZLE) private readonly db: PostgresJsDatabase<any>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async refresh(refreshToken: string): Promise<LoginResponseDTO> {
    // 1. Validate the refresh token signature/type
    let decoded: { id: string; type: string };
    try {
      decoded = await this.jwtService.verifyRefreshToken(refreshToken);
    } catch {
      throw new RpcUnauthorizedException('Invalid or expired refresh token');
    }

    // 2. Rotate it if it is the current token
    let account = await this.findRefreshable(decoded.id);
    let nextToken: string | null = null;
    if (account?.refreshToken === hashRefreshToken(refreshToken)) {
      nextToken = await this.rotate(account.id, refreshToken);
      // Lost to a concurrent request: see what the row holds now.
      if (!nextToken) account = await this.findRefreshable(decoded.id);
    }

    // 3. Otherwise it may have been replaced a moment ago
    if (account && !nextToken) {
      nextToken = await this.recentReplacement(account, refreshToken);
    }
    if (!account || !nextToken) {
      throw new RpcUnauthorizedException('Invalid or expired refresh token');
    }

    const jwtPayload: IJWTPayload = {
      id: account.id,
      info: account.email,
      type: 'access',
      role: account.isAdmin ? 'admin' : 'student',
      isAdmin: account.isAdmin,
    };
    const accessToken = await this.jwtService.generateToken(jwtPayload);

    this.logger.log(`Tokens refreshed for: ${account.email}`);

    return new LoginResponseDTO({
      message: 'Token refreshed successfully',
      accessToken,
      refreshToken: nextToken,
    });
  }

  async logout(refreshToken: string): Promise<MessageResponseDTO> {
    try {
      const decoded = await this.jwtService.verifyRefreshToken(refreshToken);
      if (await this.endSession(decoded.id, refreshToken)) {
        this.logger.log(`User logged out: ${decoded.id}`);
      }
    } catch {
      // Logout is intentionally idempotent and does not disclose token state.
    }

    return new MessageResponseDTO({ message: 'Logged out successfully' });
  }

  /** The account, if it is allowed to keep a session at all. */
  private async findRefreshable(id: string): Promise<UserRow | undefined> {
    const found = await this.findUser(id);
    if (
      !found?.refreshTokenExpiresAt ||
      found.refreshTokenExpiresAt.getTime() < Date.now() ||
      !found.isEmailVerified ||
      found.suspendedAt ||
      found.deletionRequestedAt
    ) {
      return undefined;
    }
    return found;
  }

  private async findUser(id: string): Promise<UserRow | undefined> {
    const [found] = await this.db
      .select()
      .from(user)
      .where(eq(user.id, id))
      .limit(1);
    return found;
  }

  /** Null when the stored token changed since it was read. */
  private async rotate(
    userId: string,
    currentToken: string,
  ): Promise<string | null> {
    // Whole seconds, as in the token's own `iat`, so that recentReplacement
    // can recover the exact value from the stored expiry.
    const issuedAt = Math.floor(Date.now() / 1000);
    const nextToken = await this.jwtService.deriveNextRefreshToken(
      currentToken,
      userId,
      issuedAt,
    );

    // Compare-and-swap: only one of several concurrent requests rotates.
    const rotated = await this.db
      .update(user)
      .set({
        refreshToken: hashRefreshToken(nextToken),
        refreshTokenExpiresAt: new Date(issuedAt * 1000 + this.lifetimeMs()),
      })
      .where(
        and(
          eq(user.id, userId),
          eq(user.refreshToken, hashRefreshToken(currentToken)),
        ),
      )
      .returning({ id: user.id });

    return rotated.length === 1 ? nextToken : null;
  }

  /**
   * The account's current token, if it replaced `previousToken` within the
   * grace period; null otherwise.
   */
  private async recentReplacement(
    account: UserRow,
    previousToken: string,
  ): Promise<string | null> {
    if (!account.refreshToken || !account.refreshTokenExpiresAt) return null;

    const issuedAtMs =
      account.refreshTokenExpiresAt.getTime() - this.lifetimeMs();
    if (Date.now() - issuedAtMs > REFRESH_GRACE_MS) return null;

    const candidate = await this.jwtService.deriveNextRefreshToken(
      previousToken,
      account.id,
      Math.floor(issuedAtMs / 1000),
    );
    return hashRefreshToken(candidate) === account.refreshToken
      ? candidate
      : null;
  }

  /**
   * Clears the session `refreshToken` belongs to. The browser may still hold
   * the token that was just replaced, or a refresh may finish while this runs;
   * signing out has to work in both cases.
   */
  private async endSession(
    userId: string,
    refreshToken: string,
  ): Promise<boolean> {
    for (let attempt = 0; attempt < LOGOUT_ATTEMPTS; attempt++) {
      const found = await this.findUser(userId);
      if (!found?.refreshToken) return false;
      if (
        found.refreshToken !== hashRefreshToken(refreshToken) &&
        !(await this.recentReplacement(found, refreshToken))
      ) {
        return false;
      }

      const cleared = await this.db
        .update(user)
        .set({ refreshToken: null, refreshTokenExpiresAt: null })
        .where(
          and(eq(user.id, userId), eq(user.refreshToken, found.refreshToken)),
        )
        .returning({ id: user.id });
      if (cleared.length === 1) return true;
    }
    return false;
  }

  private lifetimeMs(): number {
    const lifetime =
      this.configService.get<string>('jwt.refreshExpires') ?? '7d';
    return ms(lifetime as StringValue);
  }
}
