import { Module } from '@nestjs/common';
import { InviteController } from '../invite/invite.controller';
import { InviteService } from '../invite/invite.service';
import { RsvpsService } from '../invite/rsvps.service';
import { LocationService } from './location.service';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  controllers: [OrdersController, InviteController],
  providers: [OrdersService, InviteService, RsvpsService, LocationService],
  exports: [OrdersService],
})
export class OrdersModule {}
