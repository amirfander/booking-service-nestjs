import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetBookingByIdDto {
  @ApiProperty({ description: 'Booking ID to retrieve' })
  @IsString()
  @IsNotEmpty()
  id: string;
}
