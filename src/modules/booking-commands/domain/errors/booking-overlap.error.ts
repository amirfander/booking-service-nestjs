import { DomainError } from './domain-error';

export class BookingOverlapError extends DomainError {
  constructor() {
    super('Overlapping booking detected', 'BOOKING_COMMAND_OVERLAP');
  }
}
