import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaModule } from '../prisma/prisma.module';
import { PagBankGateway } from './gateway/pagbank.gateway';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { getJwtSecret } from '../env';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: getJwtSecret(),
    }),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService, PagBankGateway, JwtAuthGuard],
})
export class PaymentsModule {}
