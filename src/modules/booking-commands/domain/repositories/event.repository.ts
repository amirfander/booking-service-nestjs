import { BookingEvent } from '../events/booking-event.interface';

export interface EventRepsitory {
  save(event: BookingEvent): Promise<void>;
  findAll(): Promise<BookingEvent[]>;
  findByBookingId(bookingId: string): Promise<BookingEvent[]>;
}

export const EVENT_REPOSITORY = 'EVENT_REPOSITORY';
