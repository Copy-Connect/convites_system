import { BadRequestException, Body, Controller, Get, HttpCode, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser, CurrentUserPayload } from '../auth/current-user';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  checkout(@CurrentUser() user: CurrentUserPayload, @Body() body: { orderId?: unknown }) {
    return this.payments.checkout(user.sub, this.requireOrderId(body?.orderId));
  }

  @UseGuards(JwtAuthGuard)
  @Get('status')
  async status(@CurrentUser() user: CurrentUserPayload, @Query('order_id') orderId?: unknown) {
    // Resposta sempre em JSON, também quando ainda não há pagamento.
    return { payment: await this.payments.getStatus(user.sub, this.requireOrderId(orderId)) };
  }

  @Post('pagbank/notify')
  @HttpCode(200)
  notify(@Body() payload: unknown) {
    return this.payments.handleWebhook(payload);
  }

  private requireOrderId(value: unknown): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException('Informe o pedido');
    }

    return value.trim();
  }
}
