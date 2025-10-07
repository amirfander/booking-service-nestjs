import { BookingExpirationPolicy } from './booking-expiration.policy';
import { Booking } from '../entities/booking.entity';
import { BookingPeriod } from '../value-objects/booking-period.vo';

describe('BookingExpirationPolicy', () => {
  it('should expire pending booking older than EXPIRATION_MS', () => {
    const period = new BookingPeriod(
      new Date('2024-01-01T10:00:00Z'),
      new Date('2024-01-01T11:00:00Z'),
    );
    const booking = new Booking('b1', 'u1', 'r1', period);
    const now = new Date(
      booking.createdAt.getTime() + BookingExpirationPolicy.EXPIRATION_MS + 1,
    );
    expect(BookingExpirationPolicy.shouldExpire(booking, now)).toBe(true);
  });

  it('should not expire if not old enough', () => {
    const period = new BookingPeriod(
      new Date('2024-01-01T10:00:00Z'),
      new Date('2024-01-01T11:00:00Z'),
    );
    const booking = new Booking('b2', 'u1', 'r1', period);
    const now = new Date(
      booking.createdAt.getTime() + BookingExpirationPolicy.EXPIRATION_MS - 1,
    );
    expect(BookingExpirationPolicy.shouldExpire(booking, now)).toBe(false);
  });

  it('should not expire when not PENDING', () => {
    const period = new BookingPeriod(
      new Date('2024-01-01T10:00:00Z'),
      new Date('2024-01-01T11:00:00Z'),
    );
    const booking = new Booking('b3', 'u1', 'r1', period);
    booking.confirm();
    const now = new Date(
      booking.createdAt.getTime() + BookingExpirationPolicy.EXPIRATION_MS + 1,
    );
    expect(BookingExpirationPolicy.shouldExpire(booking, now)).toBe(false);
  });
});
