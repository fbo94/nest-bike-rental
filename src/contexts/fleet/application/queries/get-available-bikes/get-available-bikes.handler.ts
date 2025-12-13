import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetAvailableBikesQuery } from './get-available-bikes.query';
import * as bikeRepositoryInterface from '../../../domain/repositories/bike.repository.interface';
import { BikeResponseDto } from '../../dtos/bike-response.dto';

@QueryHandler(GetAvailableBikesQuery)
export class GetAvailableBikesHandler implements IQueryHandler<GetAvailableBikesQuery> {
  constructor(
    @Inject(bikeRepositoryInterface.BIKE_REPOSITORY)
    private readonly bikeRepository: bikeRepositoryInterface.IBikeRepository,
  ) {}

  async execute(GetAvailableBikesQuery): Promise<BikeResponseDto[]> {
    const bikes = await this.bikeRepository.findAvailableBikes();

    return bikes.map((bike) => ({
      id: bike.id.value,
      code: bike.code,
      brand: bike.brand,
      model: bike.model,
      type: bike.type.type.toString(),
      status: bike.status.value.toString(),
      pricePerMinute: bike.pricePerMinute,
      stationId: bike.stationId,
    }));
  }
}

export default GetAvailableBikesHandler;