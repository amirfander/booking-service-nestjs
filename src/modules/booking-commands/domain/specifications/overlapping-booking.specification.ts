import { Specification } from './specification.interface';
import { Booking } from '../entities/booking.entity';
import { BookingPeriod } from '../value-objects/booking-period.vo';

export class OverlappingBookingSpecification implements Specification<Booking> {
  constructor(
    private readonly period: BookingPeriod,
    private readonly roomId: string,
  ) {}

  isSatisfiedBy(booking: Booking): boolean {
    return (
      booking.roomId === this.roomId &&
      booking.period.overlaps(this.period) &&
      booking.status !== 'CANCELLED'
    );
  }
}
