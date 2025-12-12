import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BikeTypeEnum } from '../../domain/value-objects/bike-type.vo';

export class CreateBikeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  brand: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty({ enum: BikeTypeEnum })
  @IsEnum(BikeTypeEnum)
  type: BikeTypeEnum;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  stationId?: string;
}
