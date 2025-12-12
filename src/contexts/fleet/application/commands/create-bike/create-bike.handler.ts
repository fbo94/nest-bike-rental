import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { CreateBikeCommand } from './create-bike.command';
import * as bikeRepositoryInterface from '../../../domain/repositories/bike.repository.interface';
import { Bike } from '../../../domain/aggregates/bike.aggregate';
import { BikeType } from '../../../domain/value-objects/bike-type.vo';

@CommandHandler(CreateBikeCommand)
export class CreateBikeHandler implements ICommandHandler<CreateBikeCommand> {
  constructor(
    @Inject(bikeRepositoryInterface.BIKE_REPOSITORY)
    private readonly bikeRepository: bikeRepositoryInterface.IBikeRepository,
  ) {}

  async execute(command: CreateBikeCommand): Promise<string> {
    const existingBike = await this.bikeRepository.findByCode(command.code);
    if (existingBike) {
      throw new Error('Bike already exists');
    }

    const bikeType = BikeType.fromString(command.type);
    const bike = Bike.create(
      command.code,
      bikeType,
      command.brand,
      command.model,
    );

    await this.bikeRepository.save(bike);

    return bike.id.value;
  }
}
