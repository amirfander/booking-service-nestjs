import { BookingPeriod } from '../value-objects/booking-period.vo';
import { BookingCancelledEvent } from '../events/booking-cancelled.event';
import { BookingCreatedEvent } from '../events/booking-created.event';
import { BookingConfirmedEvent } from '../events/booking-confirmed.event';
import { BookingEvent } from '../events/booking-event.interface';
import { BookingCannotConfirmError } from '../errors/booking-cannot-confirm.error';
import { BookingAlreadyCancelledError } from '../errors/booking-already-cancelled.error';
import { BookingExpiredEvent } from '../events/booking-expired.event';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export class Booking {
  private _id: string;
  private _userId: string;
  private _roomId: string;
  private _period: BookingPeriod;
  private _status: BookingStatus;
  private _createdAt: Date;

  private _events: BookingEvent[] = [];

  constructor(
    id: string,
    userId: string,
    roomId: string,
    period: BookingPeriod,
  ) {
    this._id = id;
    this._userId = userId;
    this._roomId = roomId;
    this._period = period;
    this._status = 'PENDING';
    this._createdAt = new Date();
    this.recordEvent(
      new BookingCreatedEvent(
        id,
        userId,
        roomId,
        period.start,
        period.end,
        this.createdAt,
      ),
    );
  }

  get id() {
    return this._id;
  }
  get userId() {
    return this._userId;
  }
  get roomId() {
    return this._roomId;
  }
  get period() {
    return this._period;
  }
  get status() {
    return this._status;
  }
  get createdAt() {
    return this._createdAt;
  }

  confirm() {
    if (this._status !== 'PENDING') throw new BookingCannotConfirmError();
    this._status = 'CONFIRMED';
    this.recordEvent(new BookingConfirmedEvent(this._id));
  }

  cancel() {
    if (this._status === 'CANCELLED') throw new BookingAlreadyCancelledError();
    this._status = 'CANCELLED';
    this.recordEvent(new BookingCancelledEvent(this._id));
  }

  expire() {
    if (this._status !== 'PENDING') return;
    this._status = 'CANCELLED';
    this.recordEvent(new BookingExpiredEvent(this._id));
  }

  private recordEvent(event: any) {
    this._events.push(event);
  }

  pullEvents(): any[] {
    const events = [...this._events];
    this._events = [];
    return events;
  }
}
