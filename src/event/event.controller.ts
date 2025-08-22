import { Body, Controller, Post, Query } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dtos/create-event.dto';

@Controller({ path: 'events', version: '1' })
export class EventController {
  constructor(private readonly eventService: EventService) {}
  @Post('')
  async create(
    @Query('projectId') projectId: string,
    @Body() createEventDto: CreateEventDto,
  ) {
    return await this.eventService.create(projectId, createEventDto);
  }
}
