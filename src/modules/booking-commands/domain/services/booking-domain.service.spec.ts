import { BookingDomainService } from './booking-domain.service';
import { BookingRepository } from '../repositories/booking.repository';
import { BookingPeriod } from '../value-objects/booking-period.vo';
import { BookingOverlapError } from '../errors/booking-overlap.error';
import { OverlappingBookingSpecification } from '../specifications/overlapping-booking.specification';

describe('BookingDomainService', () => {
  let service: BookingDomainService;
  let repository: BookingRepository;

  beforeEach(() => {
    repository = {
      find: jest.fn(),
    } as unknown as BookingRepository;

    service = new BookingDomainService(repository);
  });

  describe('canBook', () => {
    it('returns true if no overlapping bookings found', async () => {
      (repository.find as jest.Mock).mockResolvedValue([]);
      const period = new BookingPeriod(
        new Date('2025-01-01T10:00:00Z'),
        new Date('2025-01-01T12:00:00Z'),
      );

      const result = await service.canBook('room1', period);

      expect(repository.find).toHaveBeenCalledWith(
        expect.any(OverlappingBookingSpecification),
      );
      expect(result).toBe(true);
    });

    it('returns false if overlapping bookings exist', async () => {
      (repository.find as jest.Mock).mockResolvedValue([{}]); // mock one overlapping booking
      const period = new BookingPeriod(
        new Date('2025-01-01T10:00:00Z'),
        new Date('2025-01-01T12:00:00Z'),
      );

      const result = await service.canBook('room1', period);

      expect(repository.find).toHaveBeenCalledWith(
        expect.any(OverlappingBookingSpecification),
      );
      expect(result).toBe(false);
    });
  });

  describe('ensureCanBook', () => {
    it('does not throw if room can be booked', async () => {
      jest.spyOn(service, 'canBook').mockResolvedValue(true);

      await expect(
        service.ensureCanBook(
          'room1',
          new BookingPeriod(
            new Date('2025-01-01T10:00:00Z'),
            new Date('2025-01-01T12:00:00Z'),
          ),
        ),
      ).resolves.not.toThrow();
    });

    it('throws BookingOverlapError if room cannot be booked', async () => {
      jest.spyOn(service, 'canBook').mockResolvedValue(false);

      await expect(
        service.ensureCanBook(
          'room1',
          new BookingPeriod(
            new Date('2025-01-01T10:00:00Z'),
            new Date('2025-01-01T12:00:00Z'),
          ),
        ),
      ).rejects.toThrow(BookingOverlapError);
    });
  });
});
