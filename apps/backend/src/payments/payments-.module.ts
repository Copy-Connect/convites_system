import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, PagBankGateway],
})
export class PaymentsModule {}
