import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/database/prisma.service';
import { IBikeRepository } from '../../domain/repositories/bike.repository.interface';
import { Bike } from '../../domain/aggregates/bike.aggregate';
import { BikeId } from '../../domain/value-objects/bike-id.vo';
import { BikeType } from '../../domain/value-objects/bike-type.vo';
import { BikeStatus } from '../../domain/value-objects/bike-status.vo';

@Injectable()
export class PrismaBikeRepository implements IBikeRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async save(bike: Bike): Promise<void> {
    await this.prismaService.bike.upsert({
      where: { id: bike.id.value },
      create: {
        id: bike.id.value,
        code: bike.code,
        type: bike.type.type,
        brand: bike.brand,
        model: bike.model,
        status: bike.status.value,
        stationId: bike.stationId,
      },
      update: {
        status: bike.status.value,
        stationId: bike.stationId,
      },
    });
  }

  async findById(id: BikeId): Promise<Bike | null> {
    const bikeData = await this.prismaService.bike.findUnique({
      where: { id: id.value },
    });

    if (!bikeData) return null;

    return Bike.reconstitute(
      bikeData.id,
      bikeData.code,
      BikeType.fromString(bikeData.type),
      bikeData.brand,
      BikeStatus.fromString(bikeData.status),
      bikeData.model,
      bikeData.stationId ?? undefined,
    );
  }

  async findByCode(code: string): Promise<Bike | null> {
    const bikeData = await this.prismaService.bike.findUnique({
      where: { code: code },
    });

    if (!bikeData) return null;

    return Bike.reconstitute(
      bikeData.id,
      bikeData.code,
      BikeType.fromString(bikeData.type),
      bikeData.brand,
      BikeStatus.fromString(bikeData.status),
      bikeData.model,
      bikeData.stationId ?? undefined,
    );
  }

  async findAvailableBikes(): Promise<Bike[]> {
    const bikes = await this.prismaService.bike.findMany({
      where: { status: BikeStatus.available().value },
    });

    return bikes.map((bike) =>
      Bike.reconstitute(
        bike.id,
        bike.code,
        BikeType.fromString(bike.type),
        bike.brand,
        BikeStatus.fromString(bike.status),
        bike.model,
        bike.stationId ?? undefined,
      ),
    );
  }

  async findByStation(stationId: string): Promise<Bike[]> {
    const bikes = await this.prismaService.bike.findMany({
      where: { stationId },
    });

    return bikes.map((bike) =>
      Bike.reconstitute(
        bike.id,
        bike.code,
        BikeType.fromString(bike.type),
        bike.brand,
        BikeStatus.fromString(bike.status),
        bike.model,
        bike.stationId ?? undefined,
      ),
    );
  }
}
