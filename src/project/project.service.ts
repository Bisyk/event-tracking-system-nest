import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto } from './dto/create-project.dto';
import { CryptoService } from 'src/common/services/crypto/crypto.service';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import { ApiKey } from './entities/apiKey.entity';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project, 'postgresConnection')
    private projectRepository: Repository<Project>,
    @InjectRepository(ApiKey, 'postgresConnection')
    private apiKeyRepository: Repository<ApiKey>,
    private cryptoService: CryptoService,
  ) {}
  async create(createProjectDto: CreateProjectDto) {
    const isNameAlreadyExist = await this.isNameAlreadyExist(
      createProjectDto.name,
      createProjectDto.userId,
    );

    if (isNameAlreadyExist) {
      throw new BadRequestException('Project with given name already exists');
    }

    const project = await this.projectRepository.save(createProjectDto);

    if (!project) {
      throw new InternalServerErrorException('Failed to create project');
    }

    return project;
  }

  private async isNameAlreadyExist(projectName: string, userId: string) {
    const project = await this.projectRepository.findOne({
      where: {
        name: projectName,
        userId,
      },
    });

    return !!project;
  }

  async isProjectExists(projectId: string) {
    const project = await this.projectRepository.findOne({
      where: {
        id: projectId,
      },
    });

    return !!project;
  }

  async generateApiKey(createApiKeyDto: CreateApiKeyDto) {
    const apiKey = this.cryptoService.generateApiKey();

    const hashedApiKey = await this.cryptoService.hashValue(apiKey);

    await this.apiKeyRepository.save({
      ...createApiKeyDto,
      key: hashedApiKey,
    });

    return {
      api_key: apiKey,
    };
  }
}
