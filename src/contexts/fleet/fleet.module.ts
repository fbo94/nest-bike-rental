import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { BikeController } from './presentation/http/bike.controller';
import { CreateBikeHandler } from './application/commands/create-bike/create-bike.handler';
import { GetAvailableBikesHandler } from './application/queries/get-available-bikes/get-available-bikes.handler';
import { PrismaBikeRepository } from './infrastructure/database/prisma-bike.repository';
import { BIKE_REPOSITORY } from './domain/repositories/bike.repository.interface';
import { PrismaService } from '../../shared/infrastructure/database/prisma.service';

const CommandHandlers = [CreateBikeHandler];
const QueryHandlers = [GetAvailableBikesHandler];

@Module({
  imports: [CqrsModule],
  controllers: [BikeController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    PrismaService,
    {
      provide: BIKE_REPOSITORY,
      useClass: PrismaBikeRepository,
    },
  ],
  exports: [BIKE_REPOSITORY],
})
export class FleetModule {}
