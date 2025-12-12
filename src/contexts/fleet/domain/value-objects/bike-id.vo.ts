import { ValueObject } from '../../../../shared/domain/base/value-object.base';
import { v4 as uuid4 } from 'uuid';

interface BikeIdProps {
  value: string;
}

export class BikeId extends ValueObject<BikeIdProps> {
  get value(): string {
    return this.props.value;
  }

  private constructor(props: BikeIdProps) {
    super(props);
  }

  public static create(id?: string): BikeId {
    return new BikeId({ value: id || uuid4() });
  }

  public static fromString(id: string): BikeId {
    if (!id || id.trim() === '') {
      throw new Error('Invalid id');
    }

    return new BikeId({ value: id });
  }
}
