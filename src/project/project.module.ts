import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { CryptoModule } from 'src/common/services/crypto/crypto.module';
import { ApiKey } from './entities/apiKey.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Project], 'postgresConnection'),
    TypeOrmModule.forFeature([ApiKey], 'postgresConnection'),
    CryptoModule,
  ],
  controllers: [ProjectController],
  providers: [ProjectService],
  exports: [ProjectService],
})
export class ProjectModule {}
