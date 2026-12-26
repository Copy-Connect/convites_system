import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { MercadoPagoGateway } from './gateway/mercadopago.gateway';
import { DirectPaymentsService } from './direct-payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, DirectPaymentsService, PagBankGateway, MercadoPagoGateway],
})
export class PaymentsModule {}
