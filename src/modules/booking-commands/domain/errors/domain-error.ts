export abstract class DomainError extends Error {
  readonly name: string;
  readonly code: string;

  protected constructor(message: string, code: string) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
  }
}
