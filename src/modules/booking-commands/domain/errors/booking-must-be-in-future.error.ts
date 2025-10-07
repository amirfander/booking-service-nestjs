import { DomainError } from './domain-error';

export class BookingMustBeInFutureError extends DomainError {
  constructor() {
    super(
      'Booking start date must be in the future',
      'BOOKING_MUST_BE_IN_FUTURE',
    );
  }
}
