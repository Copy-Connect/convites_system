import { Body, Controller, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { CurrentUser, CurrentUserPayload } from '../auth/current-user';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ThemeRequestsService } from './theme-requests.service';

/** Pedidos de temas que ainda não existem no site. */
@UseGuards(JwtAuthGuard)
@Controller('theme-requests')
export class ThemeRequestsController {
  constructor(private readonly requests: ThemeRequestsService) {}

  @Get()
  list(@CurrentUser() user: CurrentUserPayload) {
    return this.requests.list(user.sub);
  }

  @Post()
  create(@CurrentUser() user: CurrentUserPayload, @Body() body: Record<string, unknown>) {
    return this.requests.create(user.sub, body ?? {});
  }

  @UseGuards(AdminGuard)
  @Get('all')
  listAll() {
    return this.requests.listAll();
  }

  @UseGuards(AdminGuard)
  @Put(':id')
  answer(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.requests.answer(id, body ?? {});
  }
}
