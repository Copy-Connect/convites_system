import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { InviteController } from '../invite/invite.controller';
import { InviteService } from '../invite/invite.service';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { getJwtSecret } from '../env';

@Module({
  imports: [
    JwtModule.register({
      secret: getJwtSecret(),
    }),
  ],
  controllers: [OrdersController, InviteController],
  providers: [OrdersService, InviteService, JwtAuthGuard],
  exports: [OrdersService],
})
export class OrdersModule {}
