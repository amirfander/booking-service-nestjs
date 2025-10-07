export interface BookingEvent {
  bookingId: string;
  type: string;
  createdAt: Date;
  payload?: any;
}
