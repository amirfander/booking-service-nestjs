import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetBookingsByRoomDto {
  @ApiProperty({ description: 'Room ID to retrieve bookings for' })
  @IsString()
  @IsNotEmpty()
  roomId: string;
}
