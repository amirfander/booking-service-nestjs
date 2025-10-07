import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { BookingEvent } from '../../domain/events/booking-event.interface';
import { InMemoryEventStore } from '../repositories/in-memory-event-store.repository';
import { EVENT_REPOSITORY } from '../../domain/repositories/event.repository';
import { Inject } from '@nestjs/common';
import { BookingCreatedEvent } from '../../domain/events/booking-created.event';
import { BookingConfirmedEvent } from '../../domain/events/booking-confirmed.event';
import { BookingCancelledEvent } from '../../domain/events/booking-cancelled.event';
import { BookingExpiredEvent } from '../../domain/events/booking-expired.event';

@EventsHandler(BookingCreatedEvent, BookingConfirmedEvent, BookingCancelledEvent, BookingExpiredEvent)
export class BookingEventRecorder implements IEventHandler<BookingEvent> {
  constructor(
    @Inject(EVENT_REPOSITORY) private readonly eventStore: InMemoryEventStore,
  ) {}

  async handle(event: BookingEvent) {
    await this.eventStore.save(event);
    console.log(`Event recorded: ${event.type} for booking ${event.bookingId}`);
  }
}
