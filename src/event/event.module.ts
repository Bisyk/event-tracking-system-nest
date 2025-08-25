import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './entities/event.entity';
import { ProjectModule } from 'src/project/project.module';
import { ApiModule } from 'src/api/api.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Event], 'mongoConnection'),
    ProjectModule,
    ApiModule,
  ],
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
