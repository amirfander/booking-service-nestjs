import { BookingEvent } from './booking-event.interface';

export class BookingCreatedEvent implements BookingEvent {
  type = 'BookingCreated';
  createdAt = new Date();
  payload: {
    userId: string;
    roomId: string;
    period: { start: Date; end: Date };
    createdAt: Date;
  };

  constructor(
    public readonly bookingId: string,
    userId: string,
    roomId: string,
    periodStart: Date,
    PeriodEnd: Date,
    createdAt: Date,
  ) {
    this.payload = {
      userId,
      roomId,
      period: { start: periodStart, end: PeriodEnd },
      createdAt,
    };
  }
}
