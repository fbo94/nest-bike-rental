import { ValueObject } from '../../../../shared/domain/base/value-object.base';

export enum BikeTypeEnum {
  CITY = 'CITY',
  GRAVEL = 'GRAVEL',
  MOUNTAIN = 'MOUNTAIN',
  CARGO = 'CARGO',
  ROAD = 'ROAD',
}

interface BikeTypeProps {
  type: BikeTypeEnum;
  pricePerMinute: number;
}

export class BikeType extends ValueObject<BikeTypeProps> {
  get type() {
    return this.props.type;
  }

  get pricePerMinute() {
    return this.props.pricePerMinute;
  }

  private constructor(props: BikeTypeProps) {
    super(props);
  }

  public static road(): BikeType {
    return new BikeType({ type: BikeTypeEnum.ROAD, pricePerMinute: 10 });
  }

  public static mountain(): BikeType {
    return new BikeType({ type: BikeTypeEnum.MOUNTAIN, pricePerMinute: 15 });
  }

  public static gravel(): BikeType {
    return new BikeType({ type: BikeTypeEnum.GRAVEL, pricePerMinute: 20 });
  }

  public static city(): BikeType {
    return new BikeType({ type: BikeTypeEnum.CITY, pricePerMinute: 25 });
  }

  public static cargo(): BikeType {
    return new BikeType({ type: BikeTypeEnum.CARGO, pricePerMinute: 30 });
  }

  public static fromString(type: string): BikeType {
    switch (type) {
      case BikeTypeEnum.CITY.toString():
        return BikeType.city();
      case BikeTypeEnum.GRAVEL.toString():
        return BikeType.gravel();
      case BikeTypeEnum.MOUNTAIN.toString():
        return BikeType.mountain();
      case BikeTypeEnum.CARGO.toString():
        return BikeType.gravel();
      case BikeTypeEnum.ROAD.toString():
        return BikeType.road();
      default:
        throw new Error('Invalid bike type');
    }
  }
}