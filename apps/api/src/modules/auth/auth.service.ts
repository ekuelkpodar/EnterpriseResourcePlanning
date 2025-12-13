import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../common/prisma.service';
import * as bcrypt from 'bcrypt';
import { v4 as uuid } from 'uuid';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async validateUser(email: string, pass: string, tenantCode?: string) {
    const user = await this.prisma.user.findFirst({
      where: { email, tenant: tenantCode ? { code: tenantCode } : undefined },
      include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } },
    });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const valid = await bcrypt.compare(pass, user.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(email: string, password: string, tenantCode?: string) {
    const user = await this.validateUser(email, password, tenantCode);
    const payload = {
      sub: user.id,
      tenantId: user.tenantId,
      roles: user.roles.map((r) => r.role.code),
      permissions: user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.code)),
    };
    const accessToken = await this.jwt.signAsync(payload);
    const refreshTtlDays = Number(this.config.get('REFRESH_TOKEN_TTL_DAYS', 30));
    const refreshToken = uuid();
    await this.prisma.refreshToken.create({
      data: {
        id: refreshToken,
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + refreshTtlDays * 24 * 60 * 60 * 1000),
      },
    });
    return { accessToken, refreshToken, userId: user.id, tenantId: user.tenantId };
  }

  async refresh(token: string) {
    const existing = await this.prisma.refreshToken.findUnique({
      where: { token },
      include: { user: { include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } } } },
    });
    if (!existing || existing.revokedAt || existing.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    const payload = {
      sub: existing.user.id,
      tenantId: existing.user.tenantId,
      roles: existing.user.roles.map((r) => r.role.code),
      permissions: existing.user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.code)),
    };
    const accessToken = await this.jwt.signAsync(payload);
    return { accessToken };
  }
}
