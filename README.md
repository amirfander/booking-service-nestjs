# Booking Service (NestJS, CQRS)

A simple hotel booking API showcasing CQRS with separate command (write) and query (read) modules, in-memory repositories, and Swagger documentation.

## Design Overview

- **Architecture**: NestJS modular architecture with CQRS.
  - `BookingCommandsModule` (writes): create/confirm/cancel bookings via `CommandBus`.
  - `BookingQueriesModule` (reads): fetch availability and bookings via `QueryBus`.
  - `CqrsSharedModule`: exports NestJS `CqrsModule` globally for reuse.
- **Data Stores**:
  - Write side uses an in-memory event store and an in-memory booking repository.
  - Read side uses an in-memory read repository fed by a projection handler.
- **Process Managers**: `BookingExpirationProcessManager` demonstrates orchestration and time-based logic; unconfirmed bookings expire after 15 minutes and are treated as cancelled.
- **Validation & Errors**:
  - Global `ValidationPipe` with whitelist/transform and non-whitelisted property rejection.
  - Global `HttpExceptionFilter` for consistent error responses.
  - Domain-level errors mapped via `DomainExceptionFilter` on write controllers.
- **Policies**: Overlapping bookings for the same room and time window are prevented at the domain layer.
- **Observability**: Simple `LoggingMiddleware` logs requests.
- **API Docs**: Swagger is enabled at `/api`.

## Key Assumptions

- **Storage**: All repositories and the event store are in-memory. Restarting the app clears state.
- **Time format**: All timestamps must be ISO 8601 strings (e.g., `2025-01-01T10:00:00.000Z`). Treat inputs as UTC.
- **IDs**: `userId`, `roomId`, and `booking` IDs are strings; no format is enforced beyond non-empty strings.
- **Auth/Security**: No authentication/authorization; endpoints are open for demo/dev use only.
- **Validation**: DTOs validate presence/types; domain policies enforce booking rules (e.g., overlaps, time ranges).
- **Overlaps**: Creating a booking that overlaps an existing booking for the same room is rejected.
- **Booking window**: The start time of a booking must be at least 30 minutes in the future from the current time.
- **Expiration**: A booking must be confirmed within 15 minutes; otherwise it automatically expires and is considered cancelled.
- **Environment**: Local development only; no external services (DB, queues, schedulers).

## Project Structure (high level)

- `src/app.module.ts`: Assembles `BookingCommandsModule` and `BookingQueriesModule`.
- `src/modules/booking-commands/**`: Commands, handlers, domain, infra, REST controller.
- `src/modules/booking-queries/**`: Queries, handlers, read models, infra, REST controller.
- `src/shared/**`: CQRS shared module, exception filters, middlewares.
- `src/main.ts`: App bootstrap with pipes, filters, middleware, and Swagger.

## Prerequisites

- Node.js 18+ (recommended) and npm 9+
- Windows PowerShell (or any shell) — examples use PowerShell-compatible commands

## Setup

```bash
# from project root
npm install
```

## Run the App

```bash
# development with watch
echo Starting dev server...
npm run start:dev
```

- Server: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api`

### Production build

```bash
# build to dist
npm run build

# run compiled app
npm run start:prod
```

## Endpoints (summary)

Write (Commands) — base path: `/bookings`

- `POST /bookings` — create a booking
  - body: `{ "userId": string, "roomId": string, "start": ISOString, "end": ISOString }`
  - notes: Overlaps are prevented; the booking **start time must be at least 30 minutes in the future from now**; booking must be confirmed within 15 minutes or it will expire.
- `PATCH /bookings/:id/confirm` — confirm a booking
- `DELETE /bookings/:id` — cancel a booking

Read (Queries) — base path: `/bookings`

- `GET /bookings/available?start=ISOString&end=ISOString` — list available rooms
- `GET /bookings/:id` — get booking by id
- `GET /bookings/user/:userId` — list bookings by user
- `GET /bookings/room/:roomId` — list bookings by room

Use Swagger at `/api` for live schemas and try-it-out.

## Quick cURL examples

```bash
# Availability
curl "http://localhost:3000/bookings/available?start=$(node -e "console.log(new Date().toISOString())")&end=$(node -e "console.log(new Date(Date.now()+3600000).toISOString())")"

# Create
curl -X POST "http://localhost:3000/bookings" \
  -H "Content-Type: application/json" \
  -d '{"userId":"u1","roomId":"r1","start":"2025-01-01T10:00:00.000Z","end":"2025-01-01T11:00:00.000Z"}'

# Confirm
curl -X PATCH "http://localhost:3000/bookings/{bookingId}/confirm"

# Cancel
curl -X DELETE "http://localhost:3000/bookings/{bookingId}"
```

## Testing

```bash
# unit tests
npm test

# watch mode
npm run test:watch

# coverage (HTML report in coverage/lcov-report/index.html)
npm run test:cov

# e2e tests
npm run test:e2e
```
