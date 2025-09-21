import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from 'src/event/entities/event.entity';
import { ApiModule } from 'src/api/api.module';

@Module({
  imports: [
    CacheModule.register(),
    TypeOrmModule.forFeature([Event], 'mongoConnection'),
    ApiModule,
  ],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}
