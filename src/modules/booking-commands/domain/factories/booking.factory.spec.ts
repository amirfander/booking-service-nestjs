import { BookingFactory } from './booking.factory';
import { BookingDomainService } from '../services/booking-domain.service';
import { Booking } from '../entities/booking.entity';
import { BookingPeriod } from '../value-objects/booking-period.vo';
import { BookingMustBeInFutureError } from '../errors/booking-must-be-in-future.error';

jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid'),
}));

describe('BookingFactory', () => {
  let factory: BookingFactory;
  let domainService: BookingDomainService;

  beforeEach(() => {
    domainService = {
      ensureCanBook: jest.fn(),
    } as unknown as BookingDomainService;

    factory = new BookingFactory(domainService);
  });

  it('throws if start date is in the past or now', async () => {
    const past = new Date(Date.now() - 1000);
    await expect(
      factory.create(
        'room1',
        'user1',
        past,
        new Date(past.getTime() + 3600000),
      ),
    ).rejects.toThrow(BookingMustBeInFutureError);

    const now = new Date();
    await expect(
      factory.create('room1', 'user1', now, new Date(now.getTime() + 3600000)),
    ).rejects.toThrow(BookingMustBeInFutureError);
  });

  it('calls BookingDomainService.ensureCanBook with correct parameters', async () => {
    const start = new Date(Date.now() + 3600000);
    const end = new Date(Date.now() + 7200000);

    await factory.create('room1', 'user1', start, end);

    expect(domainService.ensureCanBook).toHaveBeenCalledTimes(1);
    const callArg = (domainService.ensureCanBook as jest.Mock).mock.calls[0][1];
    expect(callArg).toBeInstanceOf(BookingPeriod);
    expect(callArg.start).toEqual(start);
    expect(callArg.end).toEqual(end);
  });

  it('returns a Booking instance with correct properties', async () => {
    const start = new Date(Date.now() + 3600000);
    const end = new Date(Date.now() + 7200000);

    const booking = await factory.create('room1', 'user1', start, end);

    expect(booking).toBeInstanceOf(Booking);
    expect(booking.userId).toBe('user1');
    expect(booking.roomId).toBe('room1');
    expect(booking.period.start).toEqual(start);
    expect(booking.period.end).toEqual(end);
    expect(booking.id).toBe('test-uuid');
  });

  it('throws if BookingDomainService.ensureCanBook throws an error', async () => {
    const start = new Date(Date.now() + 3600000);
    const end = new Date(Date.now() + 7200000);
    const domainError = new Error('Room already booked');

    (domainService.ensureCanBook as jest.Mock).mockRejectedValue(domainError);

    await expect(factory.create('room1', 'user1', start, end)).rejects.toThrow(
      domainError,
    );
  });
});
