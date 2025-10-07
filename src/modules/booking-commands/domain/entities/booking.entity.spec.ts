import { Booking } from './booking.entity';
import { BookingPeriod } from '../value-objects/booking-period.vo';
import {
  BookingCreatedEvent,
  BookingConfirmedEvent,
  BookingCancelledEvent,
  BookingExpiredEvent,
} from '../events';
import {
  BookingCannotConfirmError,
  BookingAlreadyCancelledError,
} from '../errors';

describe('Booking Entity', () => {
  const createPeriod = () =>
    new BookingPeriod(
      new Date('2024-01-01T10:00:00Z'),
      new Date('2024-01-01T11:00:00Z'),
    );

  const createBooking = () => new Booking('b1', 'u1', 'r1', createPeriod());

  it('should create booking with pending status and record BookingCreatedEvent', () => {
    const booking = createBooking();

    expect(booking.status).toBe('PENDING');
    const events = booking.pullEvents();
    expect(events).toHaveLength(1);
    expect(events[0]).toBeInstanceOf(BookingCreatedEvent);
    expect(events[0].bookingId).toBe('b1');
    expect(events[0].payload.userId).toBe('u1');
  });

  it('should confirm a pending booking and record BookingConfirmedEvent', () => {
    const booking = createBooking();

    booking.confirm();

    expect(booking.status).toBe('CONFIRMED');
    const events = booking.pullEvents();
    expect(events).toHaveLength(2); // created + confirmed
    expect(events[1]).toBeInstanceOf(BookingConfirmedEvent);
    expect(events[1].bookingId).toBe('b1');
  });

  it('should throw if confirming non-pending booking', () => {
    const booking = createBooking();
    booking.confirm();

    expect(() => booking.confirm()).toThrow(BookingCannotConfirmError);
  });

  it('should cancel a pending booking and record BookingCancelledEvent', () => {
    const booking = createBooking();

    booking.cancel();

    expect(booking.status).toBe('CANCELLED');
    const events = booking.pullEvents();
    expect(events).toHaveLength(2); // created + cancelled
    expect(events[1]).toBeInstanceOf(BookingCancelledEvent);
  });

  it('should throw if cancelling an already cancelled booking', () => {
    const booking = createBooking();
    booking.cancel();

    expect(() => booking.cancel()).toThrow(BookingAlreadyCancelledError);
  });

  it('should not throw if cancelling a confirmed booking', () => {
    const booking = createBooking();
    booking.confirm();
    expect(() => booking.cancel()).not.toThrow();
    expect(booking.status).toBe('CANCELLED');
  });

  it('should expire pending booking and record BookingExpiredEvent', () => {
    const booking = createBooking();

    booking.expire();

    expect(booking.status).toBe('CANCELLED');
    const events = booking.pullEvents();
    expect(events[1]).toBeInstanceOf(BookingExpiredEvent);
  });

  it('should not expire confirmed booking', () => {
    const booking = createBooking();
    booking.confirm();

    booking.expire();

    expect(booking.status).toBe('CONFIRMED');
    const events = booking.pullEvents();
    // Only created + confirmed events
    expect(events).toHaveLength(2);
  });

  it('should clear events after pullEvents', () => {
    const booking = createBooking();
    const events = booking.pullEvents();
    expect(events.length).toBe(1);

    const afterPull = booking.pullEvents();
    expect(afterPull.length).toBe(0);
  });
});
