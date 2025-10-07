import { BookingOverlapError } from '../errors/booking-overlap.error';
import { BookingRepository } from '../repositories/booking.repository';
import { OverlappingBookingSpecification } from '../specifications/overlapping-booking.specification';
import { BookingPeriod } from '../value-objects/booking-period.vo';

export class BookingDomainService {
  constructor(private readonly bookingRepository: BookingRepository) {}

  async canBook(roomId: string, period: BookingPeriod): Promise<boolean> {
    const spec = new OverlappingBookingSpecification(period, roomId);
    const overlapping = await this.bookingRepository.find(spec);
    return overlapping.length === 0;
  }

  async ensureCanBook(roomId: string, dates: BookingPeriod): Promise<void> {
    const canBook = await this.canBook(roomId, dates);
    if (!canBook) {
      throw new BookingOverlapError();
    }
  }
}
