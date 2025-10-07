import { Module } from '@nestjs/common';
import { BookingQueriesController } from './interfaces/rest/booking-queries.controller';
import { BookingProjectionHandler } from './infrastructure/event-handlers/booking-projection.handler';
import { InMemoryBookingReadRepository } from './infrastructure/repositories/in-memory-booking.repository';
import { CqrsSharedModule } from '../../shared/cqrs/cqrs-shared.module';
import { BOOKING_READ_REPOSITORY } from './domain/repositories/booking-read.repository';
import { GetBookingByIdHandler } from './application/handlers/get-booking-by-id.handler';
import { GetAvailableResourcesHandler } from './application/handlers/get-available-resources.handler';
import { GetBookingsByRoomHandler } from './application/handlers/get-bookings-by-room.handler';
import { GetBookingsByUserHandler } from './application/handlers/get-bookings-by-user.handler';

@Module({
  imports: [CqrsSharedModule],
  controllers: [BookingQueriesController],
  providers: [
    BookingProjectionHandler,
    GetBookingByIdHandler,
    GetAvailableResourcesHandler,
    GetBookingsByRoomHandler,
    GetBookingsByUserHandler,
    {
      provide: BOOKING_READ_REPOSITORY,
      useClass: InMemoryBookingReadRepository,
    },
  ],
})
export class BookingQueriesModule {}
