import { IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetAvailableResourcesDto {
  @ApiProperty({
    description: 'Start date of the requested slot',
    type: String,
    format: 'date-time',
  })
  @IsDateString()
  start: string;

  @ApiProperty({
    description: 'End date of the requested slot',
    type: String,
    format: 'date-time',
  })
  @IsDateString()
  end: string;
}
