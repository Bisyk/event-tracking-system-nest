import { Body, Controller, Post, Query, UseGuards } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dtos/create-event.dto';
import { ApiGuard } from 'src/api/api.guard';

@Controller({ path: 'events', version: '1' })
export class EventController {
  constructor(private readonly eventService: EventService) {}
  @UseGuards(ApiGuard)
  @Post('')
  async create(
    @Query('projectId') projectId: string,
    @Body() createEventDto: CreateEventDto,
  ) {
    return await this.eventService.create(projectId, createEventDto);
  }
}
