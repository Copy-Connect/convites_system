import { BadRequestException, Body, Controller, Get, HttpCode, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser, CurrentUserPayload } from '../auth/current-user';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DirectPaymentsService } from './direct-payments.service';
import { getPaymentProvider, isDirectPaymentEnabled } from './payment.config';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly payments: PaymentsService,
    private readonly direct: DirectPaymentsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  checkout(@CurrentUser() user: CurrentUserPayload, @Body() body: { orderId?: unknown }) {
    return this.payments.checkout(user.sub, this.requireOrderId(body?.orderId));
  }

  /** Chave pública: embaralha o cartão no navegador, e só o PagBank consegue ler. */
  @UseGuards(JwtAuthGuard)
  @Get('card-key')
  async cardKey() {
    return { publicKey: await this.direct.getCardKey() };
  }

  @UseGuards(JwtAuthGuard)
  @Post('pix')
  async pix(@CurrentUser() user: CurrentUserPayload, @Body() body: Record<string, unknown>) {
    return { payment: await this.direct.payWithPix(user.sub, { ...body, orderId: this.requireOrderId(body?.orderId) }) };
  }

  @UseGuards(JwtAuthGuard)
  @Post('card')
  async card(@CurrentUser() user: CurrentUserPayload, @Body() body: Record<string, unknown>) {
    return { payment: await this.direct.payWithCard(user.sub, { ...body, orderId: this.requireOrderId(body?.orderId) }) };
  }

  @UseGuards(JwtAuthGuard)
  @Get('status')
  async status(@CurrentUser() user: CurrentUserPayload, @Query('order_id') orderId?: unknown) {
    // Resposta sempre em JSON, também quando ainda não há pagamento.
    return {
      payment: await this.payments.getStatus(user.sub, this.requireOrderId(orderId)),
      direct: isDirectPaymentEnabled(),
      provider: getPaymentProvider(),
    };
  }

  @Post('pagbank/notify')
  @HttpCode(200)
  notify(@Body() payload: unknown) {
    return this.payments.handleWebhook(payload);
  }

  @Post('mercadopago/notify')
  @HttpCode(200)
  notifyMercadoPago(@Body() payload: unknown, @Query() query: Record<string, unknown>) {
    return this.payments.handleMercadoPagoWebhook(payload, query);
  }

  private requireOrderId(value: unknown): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException('Informe o pedido');
    }

    return value.trim();
  }
}
