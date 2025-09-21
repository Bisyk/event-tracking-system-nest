import { Body, Controller, Get, Param, UseGuards } from '@nestjs/common';
import { StatsService } from './stats.service';
import { ApiGuard } from 'src/api/api.guard';

@Controller({
  path: 'stats',
  version: '1',
})
export class StatsController {
  constructor(private statsService: StatsService) {}

  @UseGuards(ApiGuard)
  @Get(':projectId')
  async getStats(@Param('projectId') projectId: string) {
    return await this.statsService.getStats(projectId);
  }
}
