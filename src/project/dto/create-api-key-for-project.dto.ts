import { IsNotEmpty } from 'class-validator';

export class CreateApiKeyForProjectDto {
  @IsNotEmpty()
  projectId: string;
}
