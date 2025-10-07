import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import {
  BOOKING_READ_REPOSITORY,
  BookingReadRepository,
} from '../../domain/repositories/booking-read.repository';
import { Inject } from '@nestjs/common';
import { GetAvailableResourcesQuery } from '../queries/get-available-resources.query';

@QueryHandler(GetAvailableResourcesQuery)
export class GetAvailableResourcesHandler
  implements IQueryHandler<GetAvailableResourcesQuery>
{
  constructor(
    @Inject(BOOKING_READ_REPOSITORY)
    private readonly repository: BookingReadRepository,
  ) {}

  async execute(query: GetAvailableResourcesQuery) {
    return this.repository.findAvailableResources(
      query.startDate,
      query.endDate,
    );
  }
}
