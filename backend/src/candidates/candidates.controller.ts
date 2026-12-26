import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { Candidate } from './candidate.entity';
import { CandidateProfile, SearchCandidatesDto, UpdateSummaryDto } from './candidates.dto';
import { CandidatesService } from './candidates.service';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidates: CandidatesService) {}

  @Get()
  @ApiOperation({ summary: 'List or search candidates' })
  @ApiOkResponse({ type: [Candidate] })
  search(@Query() query: SearchCandidatesDto): Promise<Candidate[]> {
    return this.candidates.search(query.search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Profile, with the answer for every opening and draft' })
  @ApiOkResponse({ type: CandidateProfile })
  @ApiNotFoundResponse({ description: 'The candidate does not exist.' })
  profile(@Param('id') id: string): Promise<CandidateProfile> {
    return this.candidates.profile(id);
  }

  @Patch(':id/summary')
  @ApiOperation({ summary: 'Edit the summary' })
  @ApiOkResponse({ type: Candidate })
  @ApiBadRequestResponse({ description: 'The summary is empty or too long.' })
  @ApiNotFoundResponse({ description: 'The candidate does not exist.' })
  updateSummary(@Param('id') id: string, @Body() body: UpdateSummaryDto): Promise<Candidate> {
    return this.candidates.updateSummary(id, body.summary);
  }
}
