import { Booking } from '../entities/booking.entity';

export class BookingExpirationPolicy {
  static readonly EXPIRATION_MS = 15 * 60 * 1000;

  static shouldExpire(booking: Booking, now: Date): boolean {
    return (
      booking.status === 'PENDING' &&
      now.getTime() - booking.createdAt.getTime() >=
        BookingExpirationPolicy.EXPIRATION_MS
    );
  }
}
