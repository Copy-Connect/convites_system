import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { argon2id, argon2Verify } from 'hash-wasm';
import { randomBytes } from 'crypto';
import { isAdmin, isAdminEmail } from '../env';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { AuthUser, ChangePasswordInput, LoginInput, LoginOutput, RegisterInput, RegisterOutput } from './auth.types';
import { EmailTokensService } from './email-tokens.service';

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 200;
// As primeiras que um robô tenta.
const COMMON_PASSWORDS = /^(?:(\w)\1+|0?123456789?0?|87654321|password\d*|senha\d*|qwerty\w*|abc12345|mudar123|conviplay\d*)$/i;

const NOT_SENT = 'Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos ou fale com o suporte';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly unusedHash = this.hashPassword(randomBytes(16).toString('hex'));

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly emailTokens: EmailTokensService,
    private readonly mail: MailService,
  ) {}

  async register(input: RegisterInput): Promise<RegisterOutput> {
    const name = typeof input.name === 'string' ? input.name.trim().slice(0, 100) || null : null;
    const email = this.normalizeEmail(input.email);
    const password = this.validatePassword(input.password);

    // Sem a confirmação por e-mail, qualquer um poderia criar a conta da equipe.
    if (isAdminEmail(email) && !this.emailTokens.enabled) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      throw new ConflictException('Este e-mail já tem conta. Entre ou use "Esqueci minha senha"');
    }

    const passwordHash = await this.hashPassword(password);
    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });

    // Se o envio falhar, a conta já existe: o link vai de novo quando a pessoa entrar.
    const needsConfirmation = this.emailTokens.enabled;
    if (needsConfirmation) {
      await this.emailTokens.send(user, 'CONFIRM');
    }

    return { user: this.serializeUser(user), needsConfirmation };
  }

  async login(input: LoginInput): Promise<LoginOutput> {
    const email = this.normalizeEmail(input.email);
    const password = this.requireString(input.password, 'Senha é obrigatória');

    if (password.length > MAX_PASSWORD_LENGTH) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }

    const user = await this.prisma.user.findUnique({ where: { email } });

    // Mesmo sem a conta, faz a conferência: o tempo de resposta não revela quais e-mails existem.
    const passwordMatches = await argon2Verify({ hash: user?.passwordHash ?? (await this.unusedHash), password });
    if (!user || !passwordMatches) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }

    if (this.emailTokens.enabled && !user.emailVerifiedAt) {
      const sent = await this.emailTokens.send(user, 'CONFIRM');
      throw new ForbiddenException({
        statusCode: 403,
        code: 'EMAIL_NOT_CONFIRMED',
        message: sent ? 'Confirme seu e-mail para entrar' : NOT_SENT,
        sent,
      });
    }

    return { token: await this.createToken(user), user: this.serializeUser(user) };
  }

  /** Responde igual exista ou não a conta, e sem esperar o envio, para não revelar quem é cliente. */
  async resendConfirmation(rawEmail?: string): Promise<void> {
    const user = await this.findForEmail(rawEmail);
    if (user && !user.emailVerifiedAt) {
      this.sendInBackground(user, 'CONFIRM');
    }
  }

  async confirmEmail(token?: string): Promise<void> {
    const id = await this.emailTokens.consume(token, 'CONFIRM');
    await this.prisma.user.update({ where: { id }, data: { emailVerifiedAt: new Date() } });
  }

  /** Responde igual exista ou não a conta, como em resendConfirmation. */
  async requestRecovery(rawEmail?: string): Promise<void> {
    const user = await this.findForEmail(rawEmail);
    if (user) {
      this.sendInBackground(user, 'RESET');
    }
  }

  /** O link chegou no e-mail da pessoa, então também serve de confirmação. Os acessos abertos antes deixam de valer. */
  async resetPassword(token?: string, rawPassword?: string): Promise<LoginOutput> {
    // Antes de gastar o link: uma senha recusada não obriga a pedir outro.
    const passwordHash = await this.hashPassword(this.validatePassword(rawPassword));
    const id = await this.emailTokens.consume(token, 'RESET');
    const now = new Date();
    const user = await this.prisma.user.update({
      where: { id },
      data: {
        passwordHash,
        sessionVersion: { increment: 1 },
        emailVerifiedAt: now,
        emailTokens: { updateMany: { where: {}, data: { expiresAt: now } } },
      },
    });
    this.notifyPasswordChange(user.email);
    return { token: await this.createToken(user), user: this.serializeUser(user) };
  }

  async getUser(id: string): Promise<AuthUser> {
    return this.serializeUser(await this.prisma.user.findUniqueOrThrow({ where: { id } }));
  }

  /** Devolve o novo acesso; os anteriores deixam de valer. */
  async changePassword(id: string, input: ChangePasswordInput): Promise<string> {
    const currentPassword = this.requireString(input.currentPassword, 'Informe a senha atual');
    const newPassword = this.validatePassword(input.newPassword);
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id } });

    if (
      currentPassword.length > MAX_PASSWORD_LENGTH ||
      !(await argon2Verify({ hash: user.passwordHash, password: currentPassword }))
    ) {
      throw new BadRequestException('A senha atual não confere');
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: { passwordHash: await this.hashPassword(newPassword), sessionVersion: { increment: 1 } },
    });
    this.notifyPasswordChange(updated.email);
    return this.createToken(updated);
  }

  private async findForEmail(rawEmail?: string) {
    const email = this.normalizeEmail(rawEmail);
    if (!this.emailTokens.enabled) {
      throw new BadRequestException('O envio de e-mails ainda não está disponível. Fale com o suporte');
    }

    return this.prisma.user.findUnique({ where: { email } });
  }

  private sendInBackground(user: { id: string; email: string }, purpose: 'CONFIRM' | 'RESET') {
    this.emailTokens.send(user, purpose).catch((error: Error) => this.logger.error(`Falha ao enviar o link: ${error.message}`));
  }

  private notifyPasswordChange(email: string) {
    void this.mail.send({
      to: email,
      subject: 'Sua senha foi trocada',
      text: 'A senha da sua conta no ConviPlay acabou de ser trocada, e os outros aparelhos precisam entrar de novo.',
      note: 'Se não foi você, abra o site, escolha "Esqueci minha senha" e fale com o suporte respondendo este e-mail.',
    });
  }

  private createToken(user: { id: string; email: string; sessionVersion: number }) {
    return this.jwt.signAsync({ sub: user.id, email: user.email, version: user.sessionVersion });
  }

  // Parâmetros recomendados pela OWASP; os dados ficam no próprio hash, então senhas antigas continuam valendo.
  private hashPassword(password: string) {
    return argon2id({
      password,
      salt: randomBytes(16),
      memorySize: 19_456,
      iterations: 2,
      parallelism: 1,
      hashLength: 32,
      outputType: 'encoded',
    });
  }

  private serializeUser(user: { id: string; name: string | null; email: string; emailVerifiedAt: Date | null }): AuthUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: isAdmin(user),
    };
  }

  private normalizeEmail(email?: string): string {
    const normalized = this.requireString(email, 'E-mail é obrigatório').trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) || normalized.length > 190) {
      throw new BadRequestException('E-mail inválido');
    }

    return normalized;
  }

  private validatePassword(password?: string): string {
    const value = this.requireString(password, 'Senha é obrigatória');

    if (value.length > MAX_PASSWORD_LENGTH) {
      throw new BadRequestException('A senha é longa demais');
    }

    if (value.length < MIN_PASSWORD_LENGTH) {
      throw new BadRequestException(`A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres`);
    }

    if (COMMON_PASSWORDS.test(value)) {
      throw new BadRequestException('Essa senha é muito fácil de adivinhar. Escolha outra');
    }

    return value;
  }

  private requireString(value: string | undefined, message: string): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException(message);
    }

    return value;
  }
}
