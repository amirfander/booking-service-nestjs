import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import {
  BOOKING_REPOSITORY,
  BookingRepository,
} from '../src/modules/booking-commands/domain/repositories/booking.repository';
import { InMemoryBookingRepository } from '../src/modules/booking-commands/infrastructure/repositories/in-memory-booking.repository';

describe('Booking e2e', () => {
  let app: INestApplication;
  let repository: InMemoryBookingRepository;

  beforeAll(async () => {
    jest.useFakeTimers();
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    repository = moduleFixture.get<BookingRepository>(
      BOOKING_REPOSITORY,
    ) as InMemoryBookingRepository;
    repository.clear();
  });

  afterAll(async () => {
    await app.close();
    const server = app.getHttpServer();
    if (server && typeof server.close === 'function') {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
    jest.useRealTimers();
  });
  afterEach(() => {
    try {
      jest.runOnlyPendingTimers();
    } catch {}
    jest.clearAllTimers();
    repository.clear();
  });

  it('should create a booking', async () => {
    await request(app.getHttpServer())
      .post('/bookings')
      .send({
        userId: 'user1',
        roomId: 'room1',
        start: new Date(new Date().getTime() + 3600000).toISOString(),
        end: new Date(new Date().getTime() + 7200000).toISOString(),
      })
      .expect(201);
  });

  it('should not allow overlapping bookings', async () => {
    const now = new Date();
    // create first booking
    await request(app.getHttpServer())
      .post('/bookings')
      .send({
        userId: 'user1',
        roomId: 'room1',
        start: new Date(now.getTime() + 3600000).toISOString(), // 1 hour from now
        end: new Date(now.getTime() + 7200000).toISOString(), // 2 hours from now
      })
      .expect(201);

    // try to create overlapping booking
    await request(app.getHttpServer())
      .post('/bookings')
      .send({
        userId: 'user2',
        roomId: 'room1',
        start: new Date(now.getTime() + 5400000).toISOString(), // 1.5 hours from now
        end: new Date(now.getTime() + 9000000).toISOString(), // 2.5 hours from now
      })
      .expect(409); // ConflictException
  });

  it('should confirm a booking', async () => {
    const now = new Date();

    const createRes = await request(app.getHttpServer())
      .post('/bookings')
      .send({
        userId: 'user1',
        roomId: 'room2',
        start: new Date(now.getTime() + 3600000).toISOString(),
        end: new Date(now.getTime() + 7200000).toISOString(),
      })
      .expect(201);

    const bookingId = createRes.body.id;

    await request(app.getHttpServer())
      .patch(`/bookings/${bookingId}/confirm`)
      .expect(200);

    const booking = await repository.findById(bookingId);
    expect(booking?.status).toBe('CONFIRMED');
  });

  it('should cancel a booking', async () => {
    const now = new Date();

    const createRes = await request(app.getHttpServer())
      .post('/bookings')
      .send({
        userId: 'user1',
        roomId: 'room3',
        start: new Date(now.getTime() + 3600000).toISOString(),
        end: new Date(now.getTime() + 7200000).toISOString(),
      })
      .expect(201);

    const bookingId = createRes.body.id;

    await request(app.getHttpServer())
      .delete(`/bookings/${bookingId}`)
      .expect(200);

    const booking = await repository.findById(bookingId);
    expect(booking?.status).toBe('CANCELLED');
  });

  it('should return available rooms', async () => {
    const response = await request(app.getHttpServer())
      .get(
        '/bookings/available?start=2025-01-04T10:00:00.000Z&end=2025-01-04T12:00:00.000Z',
      )
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });
});
