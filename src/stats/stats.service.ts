import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { EventI, StatsResponse } from './dto/stats-response.dto';

@Injectable()
export class StatsService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,

    @InjectRepository(Event, 'mongoConnection')
    private eventRepository: MongoRepository<Event>,
  ) {}

  async getTotalStats(projectId: string): Promise<StatsResponse> {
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

  async getStatsByEventsType(projectId: string, eventNamesArr: string[]) {
    const key = projectId + eventNamesArr.join(',');
    const cache = await this.cacheManager.get<string>(key);

    if (!cache) {
      const events: EventI[] = [];
      for (const eventName of eventNamesArr) {
        const count = await this.eventRepository.count({
          projectId,
          name: eventName,
        });
        events.push({
          name: eventName,
          count,
        });
      }

      const response = {
        projectId,
        totalEvents: events.reduce((acc, e) => acc + e.count, 0),
        events,
      };

      await this.cacheManager.set(
        key,
        JSON.stringify(response),
        1000 * 60 * 10,
      );

      return response;
    }

    return JSON.parse(cache) as StatsResponse;
  }
}
