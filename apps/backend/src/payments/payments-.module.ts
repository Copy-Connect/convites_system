import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { DirectPaymentsService } from './direct-payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, DirectPaymentsService, PagBankGateway],
})
export class PaymentsModule {}
