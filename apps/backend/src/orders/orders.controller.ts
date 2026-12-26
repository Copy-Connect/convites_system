import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CurrentUser, CurrentUserPayload } from '../auth/current-user';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RsvpsService } from '../invite/rsvps.service';
import { LocationService } from './location.service';
import { OrdersService } from './orders.service';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly orders: OrdersService,
    private readonly rsvps: RsvpsService,
    private readonly location: LocationService,
  ) {}

  @Get()
  list(@CurrentUser() user: CurrentUserPayload) {
    return this.orders.list(user.sub);
  }

  @Post()
  create(
    @CurrentUser() user: CurrentUserPayload,
    @Body()
    body: {
      name?: string;
      age?: number;
      address?: string;
      zipCode?: string;
      street?: string;
      addressNumber?: string;
      neighborhood?: string;
      city?: string;
      stateCode?: string;
      complement?: string;
      referencePoint?: string;
      inviteImageUrl?: string;
      themeSlug?: string;
      giftIdeas?: string;
      partyDate?: unknown;
      partyTime?: unknown;
      partyEndTime?: unknown;
      giftListUrl?: unknown;
      gifts?: unknown;
      possibleGuests?: Array<{ name?: string; age?: number }>;
    },
  ) {
    return this.orders.create({
      userId: user.sub,
      name: body.name,
      age: body.age,
      address: body.address,
      zipCode: body.zipCode,
      street: body.street,
      addressNumber: body.addressNumber,
      neighborhood: body.neighborhood,
      city: body.city,
      stateCode: body.stateCode,
      complement: body.complement,
      referencePoint: body.referencePoint,
      inviteImageUrl: body.inviteImageUrl,
      themeSlug: body.themeSlug,
      giftIdeas: body.giftIdeas,
      partyDate: body.partyDate,
      partyTime: body.partyTime,
      partyEndTime: body.partyEndTime,
      giftListUrl: body.giftListUrl,
      gifts: body.gifts,
      possibleGuests: body.possibleGuests,
    });
  }

  @Get(':id')
  get(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.orders.getById(user.sub, id);
  }

  @Get(':id/location')
  getLocation(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.location.find({ id, userId: user.sub });
  }

  @Get(':id/rsvps')
  listRsvps(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.rsvps.list(user.sub, id);
  }

  @Post(':id/rsvps')
  addRsvp(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.rsvps.add(user.sub, id, body ?? {});
  }

  @Put(':id/rsvps/:rsvpId')
  updateRsvp(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Param('rsvpId') rsvpId: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.rsvps.update(user.sub, id, rsvpId, body ?? {});
  }

  @Delete(':id/rsvps/:rsvpId')
  removeRsvp(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string, @Param('rsvpId') rsvpId: string) {
    return this.rsvps.remove(user.sub, id, rsvpId);
  }

  @Put(':id/rsvp-notice')
  setRsvpNotice(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string, @Body() body: { enabled?: unknown }) {
    return this.rsvps.setNotice(user.sub, id, body?.enabled);
  }

  @Put(':id/schedule')
  updateSchedule(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() body: { partyDate?: unknown; partyTime?: unknown; partyEndTime?: unknown },
  ) {
    return this.orders.updateSchedule(user.sub, id, body ?? {});
  }

  @Get(':id/gifts')
  getGiftList(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.orders.getGiftList(user.sub, id);
  }

  @Put(':id/gifts')
  updateGiftList(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() body: { giftListUrl?: unknown; gifts?: unknown },
  ) {
    return this.orders.updateGiftList(user.sub, id, body ?? {});
  }

  @Post(':id/gifts/:giftId/release')
  releaseGift(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Param('giftId') giftId: string,
  ) {
    return this.orders.releaseGift(user.sub, id, giftId);
  }

  @Post(':id/invite')
  generateInvite(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.orders.generateInvite(user.sub, id);
  }
}
