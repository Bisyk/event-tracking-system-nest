import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiKey } from './entities/apiKey.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ApiService {
  constructor(
    @InjectRepository(ApiKey, 'postgresConnection')
    private apiKeyRepository: Repository<ApiKey>,
  ) {}

  async saveApiKeyForProject(projectId: string, hashedKey: string) {
    const record = await this.apiKeyRepository.save({
      projectId,
      key: hashedKey,
    });

    if (!record) {
      throw new InternalServerErrorException('Failed to save api key');
    }
  }
}
