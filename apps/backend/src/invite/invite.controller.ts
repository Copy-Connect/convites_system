import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PaymentStatus } from '../payments/payment.types';
import { LocationService } from '../orders/location.service';
import { InviteService } from './invite.service';

/** Rotas públicas, sem login: usadas pelo convidado que recebeu o link. */
@Controller('public/invites')
export class InviteController {
  constructor(
    private readonly invites: InviteService,
    private readonly location: LocationService,
  ) {}

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.invites.getPublicInvite(slug);
  }

  @Get(':slug/location')
  getLocation(@Param('slug') slug: string) {
    return this.location.find({ slug, payment: { status: PaymentStatus.PAID } });
  }

  @Post(':slug/rsvps')
  confirm(@Param('slug') slug: string, @Body() body: { guests?: unknown }) {
    return this.invites.confirmGuests(slug, body?.guests);
  }

  @Post(':slug/decline')
  decline(@Param('slug') slug: string, @Body() body: { name?: unknown }) {
    return this.invites.decline(slug, body?.name);
  }

  @Post(':slug/gifts/:giftId/claim')
  claimGift(
    @Param('slug') slug: string,
    @Param('giftId') giftId: string,
    @Body() body: { name?: unknown },
  ) {
    return this.invites.claimGift(slug, giftId, body?.name);
  }

  @Post(':slug/gifts/:giftId/release')
  releaseGift(
    @Param('slug') slug: string,
    @Param('giftId') giftId: string,
    @Body() body: { token?: unknown },
  ) {
    return this.invites.releaseGift(slug, giftId, body?.token);
  }
}
