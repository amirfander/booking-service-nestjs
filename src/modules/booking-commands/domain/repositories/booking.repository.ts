import { Booking } from '../entities/booking.entity';
import { Specification } from '../specifications/specification.interface';

export interface BookingRepository {
  save(booking: Booking): Promise<void>;
  findById(id: string): Promise<Booking | null>;
  findByRoomId(roomId: string): Promise<Booking[]>;
  findAll(): Promise<Booking[]>;
  find(spec: Specification<Booking>): Promise<Booking[]>;
}

export const BOOKING_REPOSITORY = 'BOOKING_REPOSITORY';
