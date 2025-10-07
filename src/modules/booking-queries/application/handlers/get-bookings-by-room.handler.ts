import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetBookingsByRoomQuery } from '../queries/get-bookings-by-room.query';
import {
  BOOKING_READ_REPOSITORY,
  BookingReadRepository,
} from '../../domain/repositories/booking-read.repository';
import { Inject } from '@nestjs/common';

@QueryHandler(GetBookingsByRoomQuery)
export class GetBookingsByRoomHandler
  implements IQueryHandler<GetBookingsByRoomQuery>
{
  constructor(
    @Inject(BOOKING_READ_REPOSITORY)
    private readonly repository: BookingReadRepository,
  ) {}

  async execute(query: GetBookingsByRoomQuery) {
    return this.repository.findByRoomId(query.roomId);
  }
}
