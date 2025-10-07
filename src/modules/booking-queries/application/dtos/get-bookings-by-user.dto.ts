import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetBookingsByUserDto {
  @ApiProperty({ description: 'User ID to retrieve bookings for' })
  @IsString()
  @IsNotEmpty()
  userId: string;
}
