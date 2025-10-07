import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetBookingsByUserQuery } from '../queries/get-bookings-by-user.query';
import {
  BOOKING_READ_REPOSITORY,
  BookingReadRepository,
} from '../../domain/repositories/booking-read.repository';
import { Inject } from '@nestjs/common';

@QueryHandler(GetBookingsByUserQuery)
export class GetBookingsByUserHandler
  implements IQueryHandler<GetBookingsByUserQuery>
{
  constructor(
    @Inject(BOOKING_READ_REPOSITORY)
    private readonly repository: BookingReadRepository,
  ) {}

  async execute(query: GetBookingsByUserQuery) {
    return this.repository.findByUserId(query.userId);
  }
}
