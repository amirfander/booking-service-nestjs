export type BookingReadModel = {
  id: string;
  userId: string;
  roomId: string;
  startDate: Date;
  endDate: Date;
  status: 'CREATED' | 'CONFIRMED' | 'CANCELLED';
  createdAt: Date;
};
