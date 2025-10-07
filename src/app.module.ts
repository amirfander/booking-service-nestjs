import { Module } from '@nestjs/common';
import { BookingCommandsModule } from './modules/booking-commands/booking-commands.module';
import { BookingQueriesModule } from './modules/booking-queries/booking-queries.module';

@Module({
  imports: [
    BookingCommandsModule,
    BookingQueriesModule,
  ],
})
export class AppModule {}
