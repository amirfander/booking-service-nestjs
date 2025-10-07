import { BookingEvent } from './booking-event.interface';

export class BookingExpiredEvent implements BookingEvent {
  type = 'BookingExpired';
  createdAt = new Date();

  constructor(public readonly bookingId: string) {}
}
