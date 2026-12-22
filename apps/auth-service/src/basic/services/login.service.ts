import {
  ILoginService,
  LoginRequestDTO,
  LoginResponseDTO,
} from '@app/contracts';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { user } from '@app/database/schemas/user/user.schema';
import { eq, sql } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { DRIZZLE } from '@app/contracts';
import {
  hashRefreshToken,
  IJWTPayload,
  JwtService,
  RpcForbiddenException,
  RpcUnauthorizedException,
} from '@app/common';
import { ConfigService } from '@nestjs/config';
import ms, { StringValue } from 'ms';
import { LoginAttemptsService } from './login-attempts.service';

@Injectable()
export class LoginService implements ILoginService {
  private readonly logger = new Logger(LoginService.name);
  private readonly dummyPasswordHash =
    '$2b$12$8COZzWzwmv3IuQphiMbFZuaxNByAwC6hpsrwpjJGXIV/xFT9SLhg2';

  constructor(
    @Inject(DRIZZLE) private readonly db: PostgresJsDatabase<any>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly loginAttempts: LoginAttemptsService,
  ) {}

  async login(loginRequestDTO: LoginRequestDTO): Promise<LoginResponseDTO> {
    const { email, password } = loginRequestDTO;

    // 0. Stop credential stuffing against this account before doing any work.
    //    IP-based limits alone don't help here — an attacker spreads the
    //    attempts across addresses.
    await this.loginAttempts.assertNotLockedOut(email);

    // 1. Find user by email
    const [foundUser] = await this.db
      .select()
      .from(user)
      .where(eq(sql<string>`lower(${user.email})`, email))
      .limit(1);

    if (!foundUser) {
      // Keep unknown-account and wrong-password paths computationally similar.
      await bcrypt.compare(password, this.dummyPasswordHash);
      await this.loginAttempts.assertNotLockedOut(email);
      await this.loginAttempts.recordFailure(email);
      throw new RpcUnauthorizedException('Invalid credentials');
    }

    // 2. Verify password
    const isPasswordValid = await bcrypt.compare(password, foundUser.password);
    // Checked again now the slow compare is done: guesses sent in parallel all
    // pass step 0 together, and must not learn the outcome once the account has
    // locked in the meantime.
    await this.loginAttempts.assertNotLockedOut(email);
    if (!isPasswordValid) {
      await this.loginAttempts.recordFailure(email);
      throw new RpcUnauthorizedException('Invalid credentials');
    }

    // Correct credentials — a real learner is here, so stop counting.
    await this.loginAttempts.clear(email);

    // 3. Check if email is verified
    if (!foundUser.isEmailVerified) {
      throw new RpcForbiddenException('Email not verified');
    }

    // 3b. Suspended by an admin. Only revealed after a correct password, so it
    //     can't be used to probe which emails have accounts.
    if (foundUser.suspendedAt) {
      throw new RpcForbiddenException('Account suspended');
    }

    // 4. Generate tokens
    const jwtPayload: IJWTPayload = {
      id: foundUser.id,
      info: foundUser.email,
      type: 'access',
      role: foundUser.isAdmin ? 'admin' : 'student',
      isAdmin: foundUser.isAdmin,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.generateToken(jwtPayload),
      this.jwtService.generateRefreshToken(foundUser.id),
    ]);

    // 5. Update refresh token and login info in DB
    const refreshExpiresStr =
      this.configService.get<string>('jwt.refreshExpires') ?? '7d';
    const refreshTokenExpiresAt = new Date(
      Date.now() + ms(refreshExpiresStr as StringValue),
    );

    // Signing in during the deletion grace period is how a learner changes
    // their mind — it cancels the pending deletion.
    const deletionCancelled = Boolean(foundUser.deletionRequestedAt);

    await this.db
      .update(user)
      .set({
        refreshToken: hashRefreshToken(refreshToken),
        refreshTokenExpiresAt,
        lastLoginAt: new Date(),
        lastLoginMethod: 'email_password',
        ...(deletionCancelled ? { deletionRequestedAt: null } : {}),
      })
      .where(eq(user.id, foundUser.id));

    this.logger.log(
      `User logged in: ${email}${deletionCancelled ? ' (account deletion cancelled)' : ''}`,
    );

    return new LoginResponseDTO({
      message: 'Login successful',
      accessToken,
      refreshToken,
      ...(deletionCancelled ? { deletionCancelled: true } : {}),
    });
  }
}
