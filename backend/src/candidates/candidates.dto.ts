import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

export class SearchCandidatesDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Transform(trim)
  search?: string;
}

export class UpdateSummaryDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Write a summary.' })
  @MaxLength(2000, { message: 'The summary can have 2000 characters at most.' })
  summary!: string;
}
