import { Test, TestingModule } from '@nestjs/testing';
import { EventBus } from '@nestjs/cqrs';
import { BookingExpirationProcessManager } from './booking-expiration.process-manager';
import { BookingCreatedEvent } from '../../domain/events/booking-created.event';
import {
  BookingRepository,
  BOOKING_REPOSITORY,
} from '../../domain/repositories/booking.repository';
import { BookingExpirationPolicy } from '../../domain/policies/booking-expiration.policy';
import { BookingPeriod } from '../../domain/value-objects/booking-period.vo';

jest.useFakeTimers();

describe('BookingExpirationProcessManager', () => {
  let processManager: BookingExpirationProcessManager;
  let repository: jest.Mocked<BookingRepository>;
  let eventBus: jest.Mocked<EventBus>;

  beforeEach(async () => {
    repository = {
      findById: jest.fn(),
      save: jest.fn(),
    } as any;

    eventBus = {
      publishAll: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingExpirationProcessManager,
        { provide: BOOKING_REPOSITORY, useValue: repository },
        { provide: EventBus, useValue: eventBus },
      ],
    }).compile();

    processManager = module.get(BookingExpirationProcessManager);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should do nothing if booking not found', async () => {
    repository.findById.mockResolvedValueOnce(null);

    const event = new BookingCreatedEvent(
      'booking-1',
      'user-1',
      'room-1',
      new Date(),
      new Date(Date.now() + 60 * 60 * 1000),
      new Date(),
    );
    await processManager.handle(event);

    // Fast-forward timers
    jest.advanceTimersByTime(BookingExpirationPolicy.EXPIRATION_MS);

    await Promise.resolve(); // allow async tasks in setTimeout to resolve

    expect(repository.findById).toHaveBeenCalledWith('booking-1');
    expect(repository.save).not.toHaveBeenCalled();
    expect(eventBus.publishAll).not.toHaveBeenCalled();
  });

  it('should expire booking if shouldExpire returns true', async () => {
    const expiredEvent = { type: 'BookingExpired' };
    const mockBooking = {
      id: 'booking-1',
      expire: jest.fn(),
      pullEvents: jest.fn().mockReturnValue([expiredEvent]),
    };

    repository.findById.mockResolvedValueOnce(mockBooking as any);
    repository.save.mockResolvedValueOnce(undefined);
    jest.spyOn(BookingExpirationPolicy, 'shouldExpire').mockReturnValue(true);

    const event = new BookingCreatedEvent(
      'booking-1',
      'user-1',
      'room-1',
      new Date(),
      new Date(Date.now() + 60 * 60 * 1000),
      new Date(),
    );
    await processManager.handle(event);

    jest.advanceTimersByTime(BookingExpirationPolicy.EXPIRATION_MS);
    await jest.runAllTimersAsync();

    expect(repository.findById).toHaveBeenCalledWith('booking-1');
    expect(mockBooking.expire).toHaveBeenCalled();
    expect(repository.save).toHaveBeenCalledWith(mockBooking);
    expect(eventBus.publishAll).toHaveBeenCalledWith([expiredEvent]);
  });

  it('should not expire booking if shouldExpire returns false', async () => {
    const mockBooking = {
      id: 'booking-1',
      expire: jest.fn(),
      pullEvents: jest.fn(),
    };

    repository.findById.mockResolvedValueOnce(mockBooking as any);
    jest.spyOn(BookingExpirationPolicy, 'shouldExpire').mockReturnValue(false);

    const event = new BookingCreatedEvent(
      'booking-1',
      'user-1',
      'room-1',
      new Date(),
      new Date(Date.now() + 60 * 60 * 1000),
      new Date(),
    );
    await processManager.handle(event);

    jest.advanceTimersByTime(BookingExpirationPolicy.EXPIRATION_MS);
    await jest.runAllTimersAsync();

    expect(repository.findById).toHaveBeenCalledWith('booking-1');
    expect(mockBooking.expire).not.toHaveBeenCalled();
    expect(repository.save).not.toHaveBeenCalled();
    expect(eventBus.publishAll).not.toHaveBeenCalled();
  });
});
