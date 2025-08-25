import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { CryptoModule } from 'src/common/services/crypto/crypto.module';
import { ApiModule } from 'src/api/api.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Project], 'postgresConnection'),
    CryptoModule,
    ApiModule,
  ],
  controllers: [ProjectController],
  providers: [ProjectService],
  exports: [ProjectService],
})
export class ProjectModule {}
