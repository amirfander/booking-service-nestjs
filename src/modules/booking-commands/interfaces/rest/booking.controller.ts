import {
  Controller,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseFilters,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateBookingDto } from '../../application/dtos/create-booking.dto';
import { CreateBookingCommand } from '../../application/commands/create-booking.command';
import { ConfirmBookingCommand } from '../../application/commands/confirm-booking.command';
import { CancelBookingCommand } from '../../application/commands/cancel-booking.command';
import { DomainExceptionFilter } from '../filters/domain-exception.filter';

@ApiTags('Bookings - Write')
@Controller('bookings')
@UseFilters(DomainExceptionFilter)
export class BookingController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @ApiOperation({ summary: 'Create a new booking' })
  async createBooking(@Body() createBookingDto: CreateBookingDto) {
    const command = new CreateBookingCommand(
      createBookingDto.userId,
      createBookingDto.roomId,
      new Date(createBookingDto.start),
      new Date(createBookingDto.end),
    );
    var result = await this.commandBus.execute(command);
    return {
      id: result,
    };
  }

  @Patch(':id/confirm')
  @ApiOperation({ summary: 'Confirm a booking' })
  async confirmBooking(@Param('id') id: string) {
    const command = new ConfirmBookingCommand(id);
    return this.commandBus.execute(command);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancel a booking' })
  async cancelBooking(@Param('id') id: string) {
    const command = new CancelBookingCommand(id);
    return this.commandBus.execute(command);
  }
}
