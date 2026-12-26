import { IsNotEmpty, IsString } from 'class-validator';

export class AddApplicationDto {
  @IsString()
  @IsNotEmpty()
  candidateId!: string;

  @IsString()
  @IsNotEmpty()
  openingId!: string;
}
