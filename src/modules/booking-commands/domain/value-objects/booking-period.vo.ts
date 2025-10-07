import { BookingInvalidPeriodError } from '../errors/booking-invalid-period.error';

export class BookingPeriod {
  constructor(
    public start: Date,
    public end: Date,
  ) {
    if (start >= end) throw new BookingInvalidPeriodError();
  }

  overlaps(other: BookingPeriod): boolean {
    return this.start < other.end && this.end > other.start;
  }
}
