import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApiKey } from './entities/apiKey.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ApiKey], 'postgresConnection')],
  providers: [ApiService],
  exports: [ApiService],
})
export class ApiModule {}
