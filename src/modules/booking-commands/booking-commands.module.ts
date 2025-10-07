import { Module } from '@nestjs/common';
import { BookingController } from './interfaces/rest/booking.controller';
import { CreateBookingHandler } from './application/handlers/create-booking.handler';
import { ConfirmBookingHandler } from './application/handlers/confirm-booking.handler';
import { CancelBookingHandler } from './application/handlers/cancel-booking.handler';
import { BOOKING_REPOSITORY } from './domain/repositories/booking.repository';
import { InMemoryBookingRepository } from './infrastructure/repositories/in-memory-booking.repository';
import { CqrsSharedModule } from '../../shared/cqrs/cqrs-shared.module';
import { InMemoryEventStore } from './infrastructure/repositories/in-memory-event-store.repository';
import { EVENT_REPOSITORY } from './domain/repositories/event.repository';
import { BookingEventRecorder } from './infrastructure/event-handlers/event-recorder.handler';
import { BookingFactory } from './domain/factories/booking.factory';
import { BookingDomainService } from './domain/services/booking-domain.service';
import { BookingExpirationProcessManager } from './application/process-managers/booking-expiration.process-manager';

@Module({
  imports: [CqrsSharedModule],
  controllers: [BookingController],
  providers: [
    BookingFactory,
    BookingDomainService,
    BookingEventRecorder,
    CreateBookingHandler,
    ConfirmBookingHandler,
    CancelBookingHandler,
    BookingExpirationProcessManager,
    { provide: BOOKING_REPOSITORY, useClass: InMemoryBookingRepository },
    { provide: EVENT_REPOSITORY, useClass: InMemoryEventStore },
  ],
})
export class BookingCommandsModule {}
