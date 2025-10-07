import { Controller, Get, Query, Param, Post } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { GetBookingByIdDto } from '../../application/dtos/get-booking-by-id.dto';
import { GetBookingsByUserDto } from '../../application/dtos/get-bookings-by-user.dto';
import { GetBookingsByRoomDto } from '../../application/dtos/get-bookings-by-room.dto';
import { GetAvailableResourcesDto } from '../../application/dtos/get-available-resources.dto';
import { GetBookingByIdQuery } from '../../application/queries/get-booking-by-id.query';
import { GetBookingsByUserQuery } from '../../application/queries/get-bookings-by-user.query';
import { GetBookingsByRoomQuery } from '../../application/queries/get-bookings-by-room.query';
import { GetAvailableResourcesQuery } from '../../application/queries/get-available-resources.query';

@ApiTags('Bookings - Read')
@Controller('bookings')
export class BookingQueriesController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('/available')
  @ApiOperation({ summary: 'Get available rooms for a given time slot' })
  @ApiQuery({
    name: 'start',
    type: String,
    required: true,
    description: 'Start datetime of slot',
  })
  @ApiQuery({
    name: 'end',
    type: String,
    required: true,
    description: 'End datetime of slot',
  })
  async getAvailableResources(@Query() query: GetAvailableResourcesDto) {
    return this.queryBus.execute(
      new GetAvailableResourcesQuery(
        new Date(query.start),
        new Date(query.end),
      ),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  async getBookingById(@Param() params: GetBookingByIdDto) {
    return this.queryBus.execute(new GetBookingByIdQuery(params.id));
  }

  @Get('/user/:userId')
  @ApiOperation({ summary: 'Get all bookings by user ID' })
  async getBookingsByUser(@Param() params: GetBookingsByUserDto) {
    return this.queryBus.execute(new GetBookingsByUserQuery(params.userId));
  }

  @Get('/room/:roomId')
  @ApiOperation({ summary: 'Get all bookings by room ID' })
  async getBookingsByRoom(@Param() params: GetBookingsByRoomDto) {
    return this.queryBus.execute(new GetBookingsByRoomQuery(params.roomId));
  }
}
