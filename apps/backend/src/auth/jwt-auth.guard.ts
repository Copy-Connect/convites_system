import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { isAdmin } from '../env';
import { PrismaService } from '../prisma/prisma.service';
import type { CurrentUserPayload } from './current-user';
import { readSessionCookie } from './session-cookie';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const payload = await this.jwt
      .verifyAsync<CurrentUserPayload>(readSessionCookie(request) ?? '')
      .catch(() => null);

    // A conta pode ter sido apagada, ou a senha trocada, depois que o acesso foi aberto.
    const user =
      payload && (await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: { email: true, emailVerifiedAt: true, sessionVersion: true },
      }));
    if (!payload || !user || user.sessionVersion !== payload.version) {
      throw new UnauthorizedException('Entre na sua conta para continuar');
    }

    request.user = { ...payload, email: user.email, isAdmin: isAdmin(user) };
    return true;
  }
}
