import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from 'src/event/entities/event.entity';
import { MongoRepository } from 'typeorm';

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(Event, 'mongoConnection')
    private eventRepository: MongoRepository<Event>,
  ) {}

  async getStats(projectId: string) {
    const total = await this.eventRepository.count({ projectId });
    return {
      projectId,
      totalEvents: total,
    };
  }
}
