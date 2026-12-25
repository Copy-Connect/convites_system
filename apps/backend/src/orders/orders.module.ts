import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { InviteController } from '../invite/invite.controller';
import { InviteService } from '../invite/invite.service';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
    }),
  ],
  controllers: [OrdersController, InviteController],
  providers: [OrdersService, InviteService, JwtAuthGuard],
  exports: [OrdersService],
})
export class OrdersModule {}
