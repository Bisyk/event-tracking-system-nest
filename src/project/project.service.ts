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
import { CreateApiKeyForProjectDto } from './dto/create-api-key-for-project.dto';
import { ApiService } from 'src/api/api.service';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project, 'postgresConnection')
    private projectRepository: Repository<Project>,
    private cryptoService: CryptoService,
    private apiService: ApiService,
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

  async generateApiKey(createApiKeyForProjectDto: CreateApiKeyForProjectDto) {
    const apiKey = this.cryptoService.generateApiKey();

    const hashedApiKey = await this.cryptoService.hashValue(apiKey);

    await this.apiService.saveApiKeyForProject(
      createApiKeyForProjectDto.projectId,
      hashedApiKey,
    );

    return {
      api_key: apiKey,
    };
  }
}
