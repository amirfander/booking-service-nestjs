import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { ConfirmBookingCommand } from '../commands/confirm-booking.command';
import {
  BOOKING_REPOSITORY,
  BookingRepository,
} from '../../domain/repositories/booking.repository';
import { Inject } from '@nestjs/common';
import { BookingNotFoundError } from '../../domain/errors/booking-not-found.error';

@CommandHandler(ConfirmBookingCommand)
export class ConfirmBookingHandler
  implements ICommandHandler<ConfirmBookingCommand>
{
  constructor(
    @Inject(BOOKING_REPOSITORY)
    private readonly repository: BookingRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ConfirmBookingCommand) {
    const booking = await this.repository.findById(command.bookingId);
    if (!booking) throw new BookingNotFoundError();
    booking.confirm();
    await this.repository.save(booking);
    this.eventBus.publishAll(booking.pullEvents());
  }
}
