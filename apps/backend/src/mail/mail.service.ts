import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { createTransport, type Transporter } from 'nodemailer';
import { getMailConfig } from '../env';

type Message = { to: string; subject: string; text: string; action?: { label: string; url: string }; note?: string };

const TIMEOUT_MS = 15_000;

@Injectable()
export class MailService implements OnModuleInit {
  private readonly logger = new Logger('E-mail');
  private readonly config = getMailConfig();
  private readonly transport: Transporter | null = this.config && createTransport({
    host: this.config.host,
    port: this.config.port,
    secure: this.config.port === 465,
    requireTLS: this.config.port !== 465 && this.config.host !== '127.0.0.1',
    auth: { user: this.config.user, pass: this.config.password },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  });

  onModuleInit() {
    if (!this.transport) {
      this.logger.warn('Sem SMTP_USER e SMTP_PASSWORD: a confirmação de e-mail e a recuperação de senha estão desligadas');
      return;
    }

    // Só avisa no registro: um problema no e-mail não pode derrubar os convites.
    this.transport.verify().then(
      () => this.logger.log('Envio de e-mails pronto'),
      (error: Error) => this.logger.error(`O envio de e-mails não funciona: ${error.message}`),
    );
  }

  /** Devolve se o servidor de e-mail aceitou a mensagem. */
  async send(message: Message): Promise<boolean> {
    if (!this.transport || !this.config) {
      return false;
    }

    try {
      await this.transport.sendMail({
        from: { name: 'ConviPlay', address: this.config.user },
        to: { name: '', address: message.to },
        subject: message.subject,
        text: [message.text, message.action?.url, message.note, 'ConviPlay'].filter(Boolean).join('\n\n'),
        html: buildHtml(message),
        headers: { 'Auto-Submitted': 'auto-generated' },
      });
      return true;
    } catch (error) {
      this.logger.error(`Um e-mail não foi enviado: ${(error as Error).message}`);
      return false;
    }
  }
}

/** Os textos são fixos do sistema: nada digitado por clientes entra aqui, para o e-mail não servir a golpes. */
function buildHtml({ subject, text, action, note }: Message) {
  const button = action
    ? `<p style="margin:28px 0"><a href="${action.url}" style="display:inline-block;padding:14px 26px;border-radius:14px;background:#ff8f2b;color:#2f1852;font-weight:bold;text-decoration:none">${action.label}</a></p>
<p style="margin:0 0 20px;font-size:13px;color:#6b5a88">Se o botão não abrir, copie este endereço no navegador:<br><a href="${action.url}" style="color:#5b2bb5;word-break:break-all">${action.url}</a></p>`
    : '';

  return `<!DOCTYPE html>
<html lang="pt-BR"><body style="margin:0;padding:24px 12px;background:#f5f1ff;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="padding:20px 28px;background:#2f1852;color:#ffffff;font-size:22px;font-weight:bold">ConviPlay</td></tr>
<tr><td style="padding:28px;color:#2f1852;font-size:16px;line-height:1.5">
<h1 style="margin:0 0 14px;font-size:22px;line-height:1.25">${subject}</h1>
<p style="margin:0">${text}</p>
${button}
${note ? `<p style="margin:${action ? '0' : '20px 0 0'};font-size:14px;color:#6b5a88">${note}</p>` : ''}
</td></tr></table></td></tr></table></body></html>`;
}
