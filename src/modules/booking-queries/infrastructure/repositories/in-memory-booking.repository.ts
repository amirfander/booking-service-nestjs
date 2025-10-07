import { Injectable } from '@nestjs/common';
import { BookingReadModel } from '../../domain/read-models/booking.read-model';

@Injectable()
export class InMemoryBookingReadRepository {
  private bookings: BookingReadModel[] = [];
  private resources: { id: string; name: string }[] = [
    { id: '1', name: '1' },
    { id: '2', name: '2' },
    { id: '3', name: '3' },
    { id: '4', name: '4' },
    { id: '5', name: '5' },
  ];

  async findById(id: string): Promise<BookingReadModel | null> {
    return this.bookings.find((b) => b.id === id) ?? null;
  }

  async findByUserId(userId: string): Promise<BookingReadModel[]> {
    return this.bookings.filter((b) => b.userId === userId);
  }

  async findByRoomId(roomId: string): Promise<BookingReadModel[]> {
    return this.bookings.filter((b) => b.roomId === roomId);
  }

  async findAvailableResources(startDate: Date, endDate: Date) {
    const unavailableRoomIds = this.bookings
      .filter(
        (b) =>
          b.status !== 'CANCELLED' &&
          ((startDate >= b.startDate && startDate < b.endDate) ||
            (endDate > b.startDate && endDate <= b.endDate) ||
            (startDate <= b.startDate && endDate >= b.endDate)),
      )
      .map((b) => b.roomId);

    return this.resources.filter((r) => !unavailableRoomIds.includes(r.id));
  }

  async saveProjection(booking: BookingReadModel) {
    const index = this.bookings.findIndex((b) => b.id === booking.id);
    if (index === -1) this.bookings.push(booking);
    else this.bookings[index] = booking;
  }

  clear() {
    this.bookings = [];
    this.resources = [];
  }
}
