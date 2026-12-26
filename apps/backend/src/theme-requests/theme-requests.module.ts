import { Module } from '@nestjs/common';
import { ThemeRequestsController } from './theme-requests.controller';
import { ThemeRequestsService } from './theme-requests.service';

@Module({
  controllers: [ThemeRequestsController],
  providers: [ThemeRequestsService],
})
export class ThemeRequestsModule {}
