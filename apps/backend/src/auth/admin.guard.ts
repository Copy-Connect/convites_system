import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

/** Usar depois do JwtAuthGuard, que confirma quem é a pessoa. */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { user } = context.switchToHttp().getRequest();
    if (!user?.isAdmin) {
      throw new ForbiddenException('Área restrita à equipe do site');
    }

    return true;
  }
}
