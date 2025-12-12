// src/contexts/fleet/domain/events/bike-reserved.event.ts
import { DomainEvent } from '../../../../shared/domain/base/domain-event.base';

export class BikeReservedEvent extends DomainEvent {
  constructor(
    public readonly bikeId: string,
    public readonly bikeCode: string,
  ) {
    super();
  }

  eventName(): string {
    return 'bike.reserved';
  }
}
