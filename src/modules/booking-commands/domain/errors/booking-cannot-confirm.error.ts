import { DomainError } from './domain-error';

export class BookingCannotConfirmError extends DomainError {
  constructor() {
    super('Booking cannot be confirmed', 'BOOKING_COMMAND_CANNOT_CONFIRM');
  }
}
