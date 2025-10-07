import { Booking } from '../entities/booking.entity';
import { BookingDomainService } from '../services/booking-domain.service';
import { v4 as uuid } from 'uuid';
import { BookingPeriod } from '../value-objects/booking-period.vo';
import { BookingMustBeInFutureError } from '../errors/booking-must-be-in-future.error';

export class BookingFactory {
  constructor(private readonly bookingDomainService: BookingDomainService) {}

  async create(
    roomId: string,
    userId: string,
    start: Date,
    end: Date,
  ): Promise<Booking> {
    const now = new Date();
    if (start <= now) {
      throw new BookingMustBeInFutureError();
    }

    const dates = new BookingPeriod(start, end);
    await this.bookingDomainService.ensureCanBook(roomId, dates);

    const booking = new Booking(uuid(), userId, roomId, dates);
    return booking;
  }
}
