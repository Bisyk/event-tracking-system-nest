import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateApiKeyDto } from './dto/create-api-key.dto';

@Controller({ path: 'projects', version: '1' })
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @UseGuards(AuthGuard)
  @Post('')
  async create(@Body() createProjectDto: CreateProjectDto) {
    return await this.projectService.create(createProjectDto);
  }

  @Post('/generate-api-key')
  async generateApiKey(@Body() createApiKeyDto: CreateApiKeyDto) {
    return await this.projectService.generateApiKey(createApiKeyDto);
  }
}
