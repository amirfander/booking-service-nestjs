import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { CreateBookingCommand } from '../commands/create-booking.command';
import {
  BOOKING_REPOSITORY,
  BookingRepository,
} from '../../domain/repositories/booking.repository';
import { Inject } from '@nestjs/common';
import { BookingDomainService } from '../../domain/services/booking-domain.service';
import { BookingFactory } from '../../domain/factories/booking.factory';

@CommandHandler(CreateBookingCommand)
export class CreateBookingHandler
  implements ICommandHandler<CreateBookingCommand>
{
  constructor(
    @Inject(BOOKING_REPOSITORY)
    private readonly repository: BookingRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateBookingCommand) {
    // check if the resource exists
    const domainService = new BookingDomainService(this.repository);
    const factory = new BookingFactory(domainService);

    const booking = await factory.create(
      command.roomId,
      command.userId,
      command.start,
      command.end,
    );

    await this.repository.save(booking);
    this.eventBus.publishAll(booking.pullEvents());

    return booking.id;
  }
}
