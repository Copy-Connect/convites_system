// src/app.module.ts
import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { HealthController } from './health.controller';
import { MailModule } from './mail/mail.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments-.module';
import { ThemeRequestsModule } from './theme-requests/theme-requests.module';

@Module({
  imports: [
    MailModule,
    AuthModule,
    OrdersModule,
    PaymentsModule,
    ThemeRequestsModule,
  ],

  controllers: [HealthController],
})
export class AppModule {}
