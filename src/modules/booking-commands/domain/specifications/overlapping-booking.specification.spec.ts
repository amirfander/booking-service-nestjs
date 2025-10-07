import { OverlappingBookingSpecification } from './overlapping-booking.specification';
import { Booking } from '../entities/booking.entity';
import { BookingPeriod } from '../value-objects/booking-period.vo';

describe('OverlappingBookingSpecification', () => {
  let period: BookingPeriod;
  let spec: OverlappingBookingSpecification;

  beforeEach(() => {
    period = new BookingPeriod(
      new Date('2025-01-01T10:00:00Z'),
      new Date('2025-01-01T12:00:00Z'),
    );
    spec = new OverlappingBookingSpecification(period, 'room1');
  });

  it('returns true for overlapping booking in same room', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room1',
      new BookingPeriod(
        new Date('2025-01-01T11:00:00Z'),
        new Date('2025-01-01T13:00:00Z'),
      ),
    );

    expect(spec.isSatisfiedBy(booking)).toBe(true);
  });

  it('returns false for non-overlapping booking in same room', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room1',
      new BookingPeriod(
        new Date('2025-01-01T12:00:01Z'),
        new Date('2025-01-01T13:00:00Z'),
      ),
    );

    expect(spec.isSatisfiedBy(booking)).toBe(false);
  });

  it('returns false for overlapping booking in different room', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room2',
      new BookingPeriod(
        new Date('2025-01-01T11:00:00Z'),
        new Date('2025-01-01T11:30:00Z'),
      ),
    );

    expect(spec.isSatisfiedBy(booking)).toBe(false);
  });

  it('returns false for cancelled booking even if overlapping', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room1',
      new BookingPeriod(
        new Date('2025-01-01T11:00:00Z'),
        new Date('2025-01-01T11:30:00Z'),
      ),
    );

    booking.cancel();

    expect(spec.isSatisfiedBy(booking)).toBe(false);
  });

  it('returns true for booking that partially overlaps', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room1',
      new BookingPeriod(
        new Date('2025-01-01T09:30:00Z'),
        new Date('2025-01-01T10:30:00Z'),
      ),
    );

    expect(spec.isSatisfiedBy(booking)).toBe(true);
  });

  it('returns true for booking fully inside the period', () => {
    const booking = new Booking(
      'id1',
      'user1',
      'room1',
      new BookingPeriod(
        new Date('2025-01-01T10:15:00Z'),
        new Date('2025-01-01T11:45:00Z'),
      ),
    );

    expect(spec.isSatisfiedBy(booking)).toBe(true);
  });
});
