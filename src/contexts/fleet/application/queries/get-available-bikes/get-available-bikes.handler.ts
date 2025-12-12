import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetAvailableBikesQuery } from './get-available-bikes.query';
import {
  IBikeRepository,
  BIKE_REPOSITORY,
} from '../../../domain/repositories/bike.repository.interface';
import { BikeResponseDto } from '../../dtos/bike-response.dto';

@QueryHandler(GetAvailableBikesQuery)
export class GetAvailableBikesHandler implements IQueryHandler<GetAvailableBikesQuery> {
  constructor(
    @Inject(BIKE_REPOSITORY)
    private readonly bikeRepository: IBikeRepository,
  ) {}

  // async execute(GetAvailableBikesQuery): Promise<BikeResponseDto[]> {
  //   const bikes = await this.bikeRepository.findAvailableBikes();
  //
  //   return bikes.map((bike) => ({
  //     id: bike.id.value,
  //     code: bike.code,
  //     brand: bike.brand,
  //     model: bike.model,
  //     type: bike.type,
  //     status: bike.status,
  //     pricePerMinute: bike.pricePerMinute,
  //     stationId: bike.stationId,
  //   }));
  // }
}

export default GetAvailableBikesHandler;