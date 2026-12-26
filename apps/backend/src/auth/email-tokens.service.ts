import { BadRequestException, Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'crypto';
import { getMailConfig, getSiteUrl } from '../env';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';

type Purpose = 'CONFIRM' | 'RESET';
type Recipient = { id: string; email: string };

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const MAX_PER_DAY = 6;
const LINKS = {
  CONFIRM: {
    path: '/confirmar-email',
    lifetime: DAY,
    subject: 'Confirme seu e-mail',
    text: 'Falta um passo para usar sua conta no ConviPlay: confirmar que este e-mail é seu.',
    label: 'Confirmar e-mail',
    note: 'O link vale por 24 horas. Se você não criou esta conta, não confirme e ignore esta mensagem.',
  },
  RESET: {
    path: '/nova-senha',
    lifetime: 60 * MINUTE,
    subject: 'Crie uma senha nova',
    text: 'Recebemos um pedido para trocar a senha da sua conta no ConviPlay.',
    label: 'Criar senha nova',
    note: 'O link vale por 1 hora e só funciona uma vez. Se não foi você que pediu, ignore esta mensagem: sua senha continua a mesma.',
  },
} as const;

/** Links de uso único enviados por e-mail. No banco fica só o resumo do código: quem ler o banco não consegue usá-lo. */
@Injectable()
export class EmailTokensService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
  ) {}

  /** Sem o envio configurado, o site funciona como antes: não exige confirmação. */
  get enabled() {
    return getMailConfig() !== null;
  }

  /** Devolve falso só quando o envio falha; um link recente vale como enviado. */
  async send(user: Recipient, purpose: Purpose): Promise<boolean> {
    const now = Date.now();
    await this.prisma.emailToken.deleteMany({ where: { userId: user.id, createdAt: { lt: new Date(now - DAY) } } });
    const recent = await this.prisma.emailToken.findMany({
      where: { userId: user.id, purpose },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true },
    });

    // Ninguém pode usar o site para encher a caixa de outra pessoa.
    if (recent.length >= MAX_PER_DAY || (recent[0] && now - recent[0].createdAt.getTime() < MINUTE)) {
      return true;
    }

    const link = LINKS[purpose];
    const token = randomBytes(32).toString('base64url');
    const { id } = await this.prisma.emailToken.create({
      data: { userId: user.id, purpose, tokenHash: hash(token), expiresAt: new Date(now + link.lifetime) },
    });

    const sent = await this.mail.send({
      to: user.email,
      subject: link.subject,
      text: link.text,
      // Depois do "#", o código não vai para os registros do servidor nem para outros sites.
      action: { label: link.label, url: `${getSiteUrl()}${link.path}#${token}` },
      note: link.note,
    });
    if (!sent) {
      await this.prisma.emailToken.deleteMany({ where: { id } });
    }
    return sent;
  }

  /** Gasta o link e devolve de quem ele é. */
  async consume(token: unknown, purpose: Purpose): Promise<string> {
    const found =
      typeof token === 'string' && token.length < 100
        ? await this.prisma.emailToken.findUnique({ where: { tokenHash: hash(token) } })
        : null;

    // Dois cliques juntos: só o que conseguir apagar o link vale.
    const valid =
      found?.purpose === purpose &&
      found.expiresAt.getTime() > Date.now() &&
      (await this.prisma.emailToken.deleteMany({ where: { id: found.id } })).count === 1;
    if (!valid) {
      throw new BadRequestException('Este link já foi usado ou venceu. Peça um novo.');
    }

    return found.userId;
  }
}

function hash(token: string) {
  return createHash('sha256').update(token).digest('hex');
}
