import { BookingEvent } from './booking-event.interface';

export class BookingCancelledEvent implements BookingEvent {
  type = 'BookingCancelled';
  createdAt = new Date();

  constructor(public readonly bookingId: string) {}
}
