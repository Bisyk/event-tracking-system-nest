import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { StatsService } from './stats.service';
import { ApiGuard } from 'src/api/api.guard';
import { StatsResponse } from './dto/stats-response.dto';

@Controller({
  path: 'stats',
  version: '1',
})
export class StatsController {
  constructor(private statsService: StatsService) {}

  @UseGuards(ApiGuard)
  @Get(':projectId')
  async getStats(
    @Param('projectId') projectId: string,
    @Query('eventNames') eventNames: string,
  ): Promise<StatsResponse> {
    if (eventNames) {
      const eventNamesArr = eventNames.split(',');
      return await this.statsService.getStatsByEventsType(
        projectId,
        eventNamesArr,
      );
    }

    return await this.statsService.getTotalStats(projectId);
  }
}
