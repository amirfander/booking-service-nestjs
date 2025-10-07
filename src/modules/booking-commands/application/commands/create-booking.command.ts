export class CreateBookingCommand {
  constructor(
    public readonly userId: string,
    public readonly roomId: string,
    public readonly start: Date,
    public readonly end: Date,
  ) {}
}
