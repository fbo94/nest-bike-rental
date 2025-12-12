export abstract class DomainEvent {
  public readonly occuredOn: Date;

  constructor() {
    this.occuredOn = new Date();
  }

  abstract eventName(): string;
}