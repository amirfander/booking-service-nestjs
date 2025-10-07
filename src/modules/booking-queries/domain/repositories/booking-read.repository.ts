import { BookingReadModel } from '../read-models/booking.read-model';

export interface BookingReadRepository {
  findById(id: string): Promise<BookingReadModel | null>;
  findByUserId(userId: string): Promise<BookingReadModel[]>;
  findByRoomId(roomId: string): Promise<BookingReadModel[]>;
  findAvailableResources(startDate: Date, endDate: Date): Promise<any[]>;
  saveProjection?(booking: BookingReadModel): Promise<void>;
}

export const BOOKING_READ_REPOSITORY = Symbol('BOOKING_READ_REPOSITORY');
