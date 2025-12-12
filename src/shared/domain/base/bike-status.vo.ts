import { ValueObject } from './value-object.base';

export enum BikeStatusEnum {
  AVAILABLE = 'AVAILABLE',
  RENTED = 'RENTED',
  MAINTENANCE = 'MAINTENANCE',
  RETIRED = 'RETIRED',
}

interface BikeStatusProps {
  status: BikeStatusEnum;
}

export class BikeStatus extends ValueObject<BikeStatusProps> {
  get value(): BikeStatusEnum {
    return this.props.status;
  }

  private constructor(props: BikeStatusProps) {
    super(props);
  }

  public static available(): BikeStatus {
    return new BikeStatus({ status: BikeStatusEnum.AVAILABLE });
  }

  public static rented(): BikeStatus {
    return new BikeStatus({ status: BikeStatusEnum.RENTED });
  }

  public static maintenance(): BikeStatus {
    return new BikeStatus({ status: BikeStatusEnum.MAINTENANCE });
  }

  public static retired(): BikeStatus {
    return new BikeStatus({ status: BikeStatusEnum.RETIRED });
  }

  public isAvailable(): boolean {
    return this.props.status === BikeStatusEnum.AVAILABLE;
  }

  public isRented(): boolean {
    return this.props.status === BikeStatusEnum.RENTED;
  }

  public canBeRented(): boolean {
    return this.isAvailable();
  }

  public static fromString(status: string): BikeStatus {
    switch (status) {
      case BikeStatusEnum.AVAILABLE.toString():
        return BikeStatus.available();
      case BikeStatusEnum.RENTED.toString():
        return BikeStatus.rented();
      case BikeStatusEnum.MAINTENANCE.toString():
        return BikeStatus.maintenance();
      case BikeStatusEnum.RETIRED.toString():
        return BikeStatus.retired();
      default:
        throw new Error(`Invalid bike status: ${status}`);
    }
  }
}
