import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CancelBookingCommand } from '../commands/cancel-booking.command';
import {
  BOOKING_REPOSITORY,
  BookingRepository,
} from '../../domain/repositories/booking.repository';
import { Inject } from '@nestjs/common';
import { BookingNotFoundError } from '../../domain/errors/booking-not-found.error';

@CommandHandler(CancelBookingCommand)
export class CancelBookingHandler
  implements ICommandHandler<CancelBookingCommand>
{
  constructor(
    @Inject(BOOKING_REPOSITORY)
    private readonly repository: BookingRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CancelBookingCommand) {
    const booking = await this.repository.findById(command.bookingId);
    if (!booking) throw new BookingNotFoundError();
    booking.cancel();
    await this.repository.save(booking);
    this.eventBus.publishAll(booking.pullEvents());
  }
}
