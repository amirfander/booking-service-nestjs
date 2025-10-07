import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { BookingCreatedEvent } from '../../../booking-commands/domain/events/booking-created.event';
import { BookingConfirmedEvent } from '../../../booking-commands/domain/events/booking-confirmed.event';
import { BookingCancelledEvent } from '../../../booking-commands/domain/events/booking-cancelled.event';
import {
  BOOKING_READ_REPOSITORY,
  BookingReadRepository,
} from '../../domain/repositories/booking-read.repository';
import { BookingReadModel } from '../../domain/read-models/booking.read-model';
import { BookingExpiredEvent } from '../../../booking-commands/domain/events/booking-expired.event';
import { BookingEvent } from '../../../booking-commands/domain/events/booking-event.interface';

@EventsHandler(
  BookingCreatedEvent,
  BookingConfirmedEvent,
  BookingCancelledEvent,
  BookingExpiredEvent,
)
export class BookingProjectionHandler implements IEventHandler<BookingEvent> {
  constructor(
    @Inject(BOOKING_READ_REPOSITORY)
    private readonly readRepo: BookingReadRepository,
  ) {}

  async handle(event: BookingEvent) {
    if (event instanceof BookingCreatedEvent) {
      await this.handleCreated(event);
      return;
    }

    if (event instanceof BookingConfirmedEvent) {
      await this.updateStatus(event.bookingId, 'CONFIRMED');
      return;
    }

    if (
      event instanceof BookingCancelledEvent ||
      event instanceof BookingExpiredEvent
    ) {
      await this.updateStatus(event.bookingId, 'CANCELLED');
      return;
    }
  }

  private async handleCreated(event: BookingCreatedEvent) {
    const projection: BookingReadModel = {
      id: event.bookingId,
      userId: event.payload.userId,
      roomId: event.payload.roomId,
      startDate: event.payload.period.start,
      endDate: event.payload.period.end,
      status: 'CREATED',
      createdAt: event.payload.createdAt,
    };

    if (this.readRepo.saveProjection) {
      await this.readRepo.saveProjection(projection);
    }
  }

  private async updateStatus(
    bookingId: string,
    status: 'CANCELLED' | 'CONFIRMED',
  ) {
    const existing = await this.readRepo.findById(bookingId);
    if (!existing) return;

    existing.status = status;
    if (this.readRepo.saveProjection) {
      await this.readRepo.saveProjection(existing);
    }
  }
}
