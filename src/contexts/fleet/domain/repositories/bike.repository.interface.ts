import { Bike } from '../aggregates/bike.aggregate';
import { BikeId } from '../value-objects/bike-id.vo';

export interface IBikeRepository {
  save(bike: Bike): Promise<void>;
  findById(id: BikeId): Promise<Bike | null>;
  findByCode(code: string): Promise<Bike | null>;
  findAvailableBikes(): Promise<Bike[]>;
  findByStation(stationId: string): Promise<Bike[]>;
}

export const BIKE_REPOSITORY = Symbol('BIKE_REPOSITORY');
