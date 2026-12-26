import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import type { Candidate } from './candidate.entity';
import { SearchCandidatesDto, UpdateSummaryDto } from './candidates.dto';
import { type CandidateProfile, CandidatesService } from './candidates.service';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidates: CandidatesService) {}

  @Get()
  search(@Query() query: SearchCandidatesDto): Promise<Candidate[]> {
    return this.candidates.search(query.search);
  }

  @Get(':id')
  profile(@Param('id') id: string): Promise<CandidateProfile> {
    return this.candidates.profile(id);
  }

  @Patch(':id/summary')
  updateSummary(@Param('id') id: string, @Body() body: UpdateSummaryDto): Promise<Candidate> {
    return this.candidates.updateSummary(id, body.summary);
  }
}
