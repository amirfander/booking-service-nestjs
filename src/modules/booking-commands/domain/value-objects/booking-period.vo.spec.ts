import { BookingInvalidPeriodError } from '../errors/booking-invalid-period.error';
import { BookingPeriod } from './booking-period.vo';

describe('BookingPeriod', () => {
  it('throws when start >= end', () => {
    const start = new Date('2024-01-02T10:00:00Z');
    const end = new Date('2024-01-02T10:00:00Z');
    expect(() => new BookingPeriod(end, start)).toThrow();
    expect(() => new BookingPeriod(start, end)).toThrow(
      BookingInvalidPeriodError,
    );
  });

  it('overlaps returns true for overlapping periods', () => {
    const a = new BookingPeriod(
      new Date('2024-01-02T10:00:00Z'),
      new Date('2024-01-02T12:00:00Z'),
    );
    const b = new BookingPeriod(
      new Date('2024-01-02T11:00:00Z'),
      new Date('2024-01-02T13:00:00Z'),
    );
    expect(a.overlaps(b)).toBe(true);
    expect(b.overlaps(a)).toBe(true);
  });

  it('overlaps returns false for disjoint periods', () => {
    const a = new BookingPeriod(
      new Date('2024-01-02T08:00:00Z'),
      new Date('2024-01-02T09:00:00Z'),
    );
    const b = new BookingPeriod(
      new Date('2024-01-02T10:00:00Z'),
      new Date('2024-01-02T11:00:00Z'),
    );
    expect(a.overlaps(b)).toBe(false);
    expect(b.overlaps(a)).toBe(false);
  });
});
