import { AggregateRoot } from '../../../../shared/domain/base/aggregate-root.base';
import { BikeId } from '../value-objects/bike-id.vo';
import { BikeType } from '../value-objects/bike-type.vo';
import { BikeStatus } from '../value-objects/bike-status.vo';
import { BikeReservedEvent } from '../events/bike-reserved';
import { BikeReleasedEvent } from '../events/bike-released.event';

interface BikeProps {
  code: string;
  type: BikeType;
  status: BikeStatus;
  brand: string;
  model: string;
  stationId?: string;
}

export class Bike extends AggregateRoot<BikeId> {
  private props: BikeProps;

  private constructor(id: BikeId, props: BikeProps) {
    super(id);
    this.props = props;
  }

  public static create(
    code: string,
    type: BikeType,
    brand: string,
    model: string,
    stationId?: string,
  ): Bike {
    return new Bike(BikeId.create(), {
      code,
      type,
      status: BikeStatus.available(),
      brand,
      model,
      stationId,
    });
  }

  public static reconstitute(
    id: string,
    code: string,
    type: BikeType,
    brand: string,
    status: BikeStatus,
    model: string,
    stationId?: string,
  ): Bike {
    return new Bike(BikeId.fromString(id), {
      code,
      type,
      status,
      brand,
      model,
      stationId,
    });
  }

  public reserve(): void {
    if (!this.props.status.isAvailable()) {
      throw new Error('Bike is not available');
    }

    this.props.status = BikeStatus.reserved();
    this.addDomainEvent(new BikeReservedEvent(this.id.value, this.props.code));
  }

  public release(stationId: string): void {
    if (!this.props.status.isRented()) {
      throw new Error('Bike is not rented');
    }

    this.props.status = BikeStatus.available();
    this.addDomainEvent(
      new BikeReleasedEvent(this.id.value, this.props.code, stationId),
    );
  }

  public sendToMaintenance(): void {
    this.props.status = BikeStatus.maintenance();
  }

  public returnFromMaintenance(): void {
    if (BikeStatus.maintenance() !== this.props.status) {
      throw new Error(`Bike ${this.props.code} is not in maintenance`);
    }
    this.props.status = BikeStatus.available();
  }

  get code(): string {
    return this.props.code;
  }

  get type(): BikeType {
    return this.props.type;
  }

  get brand(): string {
    return this.props.brand;
  }

  get model(): string {
    return this.props.model;
  }

  get status(): BikeStatus {
    return this.props.status;
  }

  get stationId(): string | undefined {
    return this.props.stationId;
  }

  get pricePerMinute(): number {
    return this.props.type.pricePerMinute;
  }

  public isAvailable(): boolean {
    return this.props.status.isAvailable();
  }
}
