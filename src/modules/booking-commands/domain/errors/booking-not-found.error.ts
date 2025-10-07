import { DomainError } from './domain-error';

export class BookingNotFoundError extends DomainError {
  constructor() {
    super('Booking not found', 'BOOKING_QUERY_NOT_FOUND');
  }
}
