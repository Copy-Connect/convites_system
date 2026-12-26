import { Body, Controller, Get, HttpCode, Post, Put, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { ChangePasswordInput, LoginInput, RegisterInput } from './auth.types';
import { CurrentUser, CurrentUserPayload } from './current-user';
import { JwtAuthGuard } from './jwt-auth.guard';
import { clearSessionCookie, setSessionCookie } from './session-cookie';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  register(@Body() body: RegisterInput) {
    return this.auth.register(body ?? {});
  }

  @Post('login')
  async login(@Body() body: LoginInput, @Res({ passthrough: true }) response: Response) {
    const { token, user } = await this.auth.login(body ?? {});
    setSessionCookie(response, token);
    return { user };
  }

  @Post('email/resend')
  @HttpCode(204)
  resendConfirmation(@Body() body: { email?: string }) {
    return this.auth.resendConfirmation(body?.email);
  }

  /** Não abre a conta: quem confirma pode não ser quem escolheu a senha. */
  @Post('email/confirm')
  @HttpCode(204)
  confirmEmail(@Body() body: { token?: string }) {
    return this.auth.confirmEmail(body?.token);
  }

  @Post('recovery')
  @HttpCode(204)
  requestRecovery(@Body() body: { email?: string }) {
    return this.auth.requestRecovery(body?.email);
  }

  @Post('recovery/reset')
  async resetPassword(
    @Body() body: { token?: string; password?: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    const { token, user } = await this.auth.resetPassword(body?.token, body?.password);
    setSessionCookie(response, token);
    return { user };
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response) {
    clearSessionCookie(response);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@CurrentUser() user: CurrentUserPayload) {
    return { user: await this.auth.getUser(user.sub) };
  }

  /** Encerra os outros acessos e mantém o deste aparelho. */
  @UseGuards(JwtAuthGuard)
  @Put('password')
  async changePassword(
    @CurrentUser() user: CurrentUserPayload,
    @Body() body: ChangePasswordInput,
    @Res({ passthrough: true }) response: Response,
  ) {
    setSessionCookie(response, await this.auth.changePassword(user.sub, body ?? {}));
    return { changed: true };
  }
}
