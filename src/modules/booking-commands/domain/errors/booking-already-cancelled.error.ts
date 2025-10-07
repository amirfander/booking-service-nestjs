import { DomainError } from './domain-error';

export class BookingAlreadyCancelledError extends DomainError {
  constructor() {
    super('Booking already cancelled', 'BOOKING_COMMAND_ALREADY_CANCELLED');
  }
}
