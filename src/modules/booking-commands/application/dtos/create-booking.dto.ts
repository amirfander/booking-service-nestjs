import { IsNotEmpty, IsString, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty({ description: 'User ID making the booking' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ description: 'Room ID to be booked' })
  @IsString()
  @IsNotEmpty()
  roomId: string;

  @ApiProperty({
    description: 'Start date of booking',
    type: String,
    format: 'date-time',
  })
  @IsDateString()
  start: string;

  @ApiProperty({
    description: 'End date of booking',
    type: String,
    format: 'date-time',
  })
  @IsDateString()
  end: string;
}
