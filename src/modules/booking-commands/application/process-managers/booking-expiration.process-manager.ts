import { EventBus, EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { BookingCreatedEvent } from '../../domain/events/booking-created.event';
import {
  BOOKING_REPOSITORY,
  BookingRepository,
} from '../../domain/repositories/booking.repository';
import { Inject } from '@nestjs/common';
import { BookingExpirationPolicy } from '../../domain/policies/booking-expiration.policy';

@EventsHandler(BookingCreatedEvent)
export class BookingExpirationProcessManager
  implements IEventHandler<BookingCreatedEvent>
{
  constructor(
    @Inject(BOOKING_REPOSITORY)
    private readonly repository: BookingRepository,
    private readonly eventBus: EventBus,
  ) {}

  async handle(event: BookingCreatedEvent) {
    const delay = BookingExpirationPolicy.EXPIRATION_MS;
    // in real systems this should be replaced with a job queue or delay queue
    setTimeout(async () => {
      const booking = await this.repository.findById(event.bookingId);
      if (!booking) return;
      if (BookingExpirationPolicy.shouldExpire(booking, new Date())) {
        booking.expire();
        await this.repository.save(booking);
        const events = booking.pullEvents();
        this.eventBus.publishAll(events);
      }
    }, delay);
  }
}
