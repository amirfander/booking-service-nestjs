import { DomainError } from './domain-error';

export class BookingInvalidPeriodError extends DomainError {
  constructor() {
    super(
      'Start date must be before end date',
      'BOOKING_COMMAND_INVALID_PERIOD',
    );
  }
}
