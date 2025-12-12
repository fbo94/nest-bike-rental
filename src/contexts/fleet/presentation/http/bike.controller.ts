import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateBikeDto } from '../../application/dtos/create-bike.dto';
import { BikeResponseDto } from '../../application/dtos/bike-response.dto';
import { CreateBikeCommand } from '../../application/commands/create-bike/create-bike.command';
import { GetAvailableBikesQuery } from '../../application/queries/get-available-bikes/get-available-bikes.query';

@ApiTags('Bikes')
@Controller('bikes')
export class BikeController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new bike' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    type: BikeResponseDto,
    description: 'The record has been successfully created.',
  })
  async create(@Body() dto: CreateBikeDto): Promise<{ id: string }> {
    const bikeId = await this.commandBus.execute(
      new CreateBikeCommand(
        dto.code,
        dto.brand,
        dto.model,
        dto.type,
        dto.stationId,
      ),
    );

    return { id: bikeId };
  }

  @Get('available')
  @ApiOperation({ summary: 'Get all available bikes' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of available bikes',
    type: [BikeResponseDto],
  })
  async getAvailableBikes(): Promise<BikeResponseDto[]> {
    return this.queryBus.execute(new GetAvailableBikesQuery());
  }
}
