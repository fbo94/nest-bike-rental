import { DomainEvent } from '../../../../shared/domain/base/domain-event.base';

export class BikeReleasedEvent extends DomainEvent {
  constructor(
    public readonly bikeId: string,
    public readonly bikeCode: string,
    public readonly stationId: string,
  ) {
    super();
  }

  eventName(): string {
    return 'bike.released';
  }
}
