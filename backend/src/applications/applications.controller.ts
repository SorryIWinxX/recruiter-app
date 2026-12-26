import { Body, Controller, HttpCode, Param, Post } from '@nestjs/common';
import { RecruiterId } from '../recruiters/recruiter-id.decorator';
import { AddApplicationDto } from './applications.dto';
import { ApplicationsService, type SavedApplication } from './applications.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applications: ApplicationsService) {}

  @Post()
  add(
    @Body() body: AddApplicationDto,
    @RecruiterId() recruiterId: string,
  ): Promise<SavedApplication> {
    return this.applications.add(body.candidateId, body.openingId, recruiterId);
  }

  @Post(':id/present')
  @HttpCode(200)
  present(@Param('id') id: string, @RecruiterId() recruiterId: string): Promise<SavedApplication> {
    return this.applications.present(id, recruiterId);
  }

  @Post(':id/withdraw')
  @HttpCode(200)
  withdraw(@Param('id') id: string, @RecruiterId() recruiterId: string): Promise<SavedApplication> {
    return this.applications.withdraw(id, recruiterId);
  }
}
