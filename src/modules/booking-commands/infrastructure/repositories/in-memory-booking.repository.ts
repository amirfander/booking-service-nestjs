import { Injectable } from '@nestjs/common';
import { BookingRepository } from '../../domain/repositories/booking.repository';
import { Booking } from '../../domain/entities/booking.entity';
import { Specification } from '../../domain/specifications/specification.interface';

@Injectable()
export class InMemoryBookingRepository implements BookingRepository {
  private bookings: Booking[] = [];

  async find(spec: Specification<Booking>): Promise<Booking[]> {
    return this.bookings.filter((b) => spec.isSatisfiedBy(b));
  }

  async save(booking: Booking): Promise<void> {
    const index = this.bookings.findIndex((b) => b.id === booking.id);
    if (index >= 0) this.bookings[index] = booking;
    else this.bookings.push(booking);
  }

  async findById(id: string): Promise<Booking | null> {
    const booking = this.bookings.find((b) => b.id === id);
    return booking ?? null;
  }

  async findByRoomId(roomId: string): Promise<Booking[]> {
    return this.bookings.filter((b) => b.roomId === roomId);
  }

  async findAll(): Promise<Booking[]> {
    return [...this.bookings];
  }

  clear(): void {
    this.bookings = [];
  }
}
