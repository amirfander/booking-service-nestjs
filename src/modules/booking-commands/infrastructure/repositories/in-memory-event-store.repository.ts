import { Injectable } from '@nestjs/common';
import { BookingEvent } from '../../domain/events/booking-event.interface';

@Injectable()
export class InMemoryEventStore {
  private events: BookingEvent[] = [];

  async save(event: BookingEvent): Promise<void> {
    this.events.push(event);
  }

  async findAll(): Promise<BookingEvent[]> {
    return [...this.events];
  }

  async findByBookingId(bookingId: string): Promise<BookingEvent[]> {
    return this.events.filter((e) => e.bookingId === bookingId);
  }

  clear(): void {
    this.events = [];
  }
}
