import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from 'src/event/entities/event.entity';
import { MongoRepository } from 'typeorm';
import { StatsResponse } from './dto/stats-response.dto';

@Injectable()
export class StatsService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,

    @InjectRepository(Event, 'mongoConnection')
    private eventRepository: MongoRepository<Event>,
  ) {}

  async getStats(projectId: string): Promise<StatsResponse> {
    const cache = await this.cacheManager.get<string>(projectId);

    if (!cache) {
      const total = await this.eventRepository.count({ projectId });

      const response = {
        projectId,
        totalEvents: total,
      };

      await this.cacheManager.set(
        projectId,
        JSON.stringify(response),
        1000 * 60 * 10, // 10 minutes
      );

      return response;
    }

    return JSON.parse(cache) as StatsResponse;
  }
}
