import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateEventDto } from './dtos/create-event.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from './entities/event.entity';
import { Repository } from 'typeorm';
import { ProjectService } from 'src/project/project.service';

@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event, 'mongoConnection')
    private eventRepository: Repository<Event>,
    private projectService: ProjectService,
  ) {}

  async create(createEventDto: CreateEventDto) {
    const isProjectExists = await this.projectService.isProjectExists(
      createEventDto.projectId,
    );

    if (!isProjectExists) {
      throw new BadRequestException(
        "Project with given projectId didn't exist",
      );
    }

    const event = await this.eventRepository.save(createEventDto);

    return event;
  }
}
