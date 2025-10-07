import { BookingOverlapError } from '../../domain/errors';
import { DomainError } from '../../domain/errors/domain-error';
import {
  HttpException,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

export class ApplicationErrorMapper {
  static toHttp(error: DomainError): HttpException {
    switch (error.code) {
      case 'BOOKING_COMMAND_OVERLAP':
        return new ConflictException(error.message);

      case 'BOOKING_COMMAND_ALREADY_CANCELLED':
        return new ConflictException(error.message);

      case 'BOOKING_COMMAND_CANNOT_CONFIRM':
        return new ConflictException(error.message);

      case 'BOOKING_COMMAND_INVALID_PERIOD':
        return new BadRequestException(error.message);

      case 'BOOKING_QUERY_NOT_FOUND':
        return new NotFoundException(error.message);

      case 'BOOKING_COMMAND_INVALID_PERIOD':
        return new BadRequestException(error.message);

      case 'BOOKING_MUST_BE_IN_FUTURE':
        return new BadRequestException(error.message);

      default:
        return new BadRequestException(error.message);
    }
  }
}
