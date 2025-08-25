import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiKey } from './entities/apiKey.entity';
import { Repository } from 'typeorm';
import { CryptoService } from 'src/common/services/crypto/crypto.service';

@Injectable()
export class ApiService {
  constructor(
    @InjectRepository(ApiKey, 'postgresConnection')
    private apiKeyRepository: Repository<ApiKey>,
    private cryptoService: CryptoService,
  ) {}

  async saveApiKeyForProject(projectId: string, encryptedApiKey: string) {
    const record = await this.apiKeyRepository.save({
      projectId,
      key: encryptedApiKey,
    });

    if (!record) {
      throw new InternalServerErrorException('Failed to save api key');
    }
  }

  async isApiKeyValidForProject(projectId: string, apiKey: string) {
    const keys = await this.apiKeyRepository.find({
      where: { projectId },
    });

    if (!keys.length) {
      throw new BadRequestException('No API keys found for project');
    }

    for (const record of keys) {
      const isMatch = await this.cryptoService.verifyValue(apiKey, record.key);
      if (isMatch) {
        return true;
      }
    }

    throw new BadRequestException('Invalid API key');
  }
}
