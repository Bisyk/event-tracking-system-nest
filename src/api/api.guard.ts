import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ApiService } from './api.service';

@Injectable()
export class ApiGuard implements CanActivate {
  constructor(private apiService: ApiService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const apiKeyHeader = request.headers['x-api-key'] as string | undefined;
    const projectId = request.query.projectId as string;

    const isApiKeyValid = await this.apiService.isApiKeyValidForProject(
      projectId,
      apiKeyHeader!,
    );

    if (isApiKeyValid) {
      return true;
    }

    return false;
  }
}
