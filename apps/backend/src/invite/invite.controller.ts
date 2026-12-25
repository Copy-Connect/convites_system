import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { InviteService } from './invite.service';

/** Rotas públicas, sem login: usadas pelo convidado que recebeu o link. */
@Controller('public/invites')
export class InviteController {
  constructor(private readonly invites: InviteService) {}

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.invites.getPublicInvite(slug);
  }

  @Post(':slug/rsvps')
  confirm(@Param('slug') slug: string, @Body() body: { guests?: unknown }) {
    return this.invites.confirmGuests(slug, body?.guests);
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
