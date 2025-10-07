import { BookingEvent } from './booking-event.interface';

export class BookingConfirmedEvent implements BookingEvent {
  type = 'BookingConfirmed';
  createdAt = new Date();

  constructor(public readonly bookingId: string) {}
}
