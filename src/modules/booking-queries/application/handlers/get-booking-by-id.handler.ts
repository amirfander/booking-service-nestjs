import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetBookingByIdQuery } from '../queries/get-booking-by-id.query';
import {
  BOOKING_READ_REPOSITORY,
  BookingReadRepository,
} from '../../domain/repositories/booking-read.repository';
import { Inject } from '@nestjs/common';

@QueryHandler(GetBookingByIdQuery)
export class GetBookingByIdHandler
  implements IQueryHandler<GetBookingByIdQuery>
{
  constructor(
    @Inject(BOOKING_READ_REPOSITORY)
    private readonly repository: BookingReadRepository,
  ) {}

  async execute(query: GetBookingByIdQuery) {
    return this.repository.findById(query.id);
  }
}
