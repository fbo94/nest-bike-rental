import { ApiProperty } from '@nestjs/swagger';

export class BikeResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  brand: string;

  @ApiProperty()
  model: string;

  @ApiProperty({ enum: ['MOUNTAIN', 'ROAD', 'GRAVEL', 'CITY', 'CARGO'] })
  type: string;

  @ApiProperty({
    enum: ['AVAILABLE', 'RESERVED', 'RENTED', 'MAINTENANCE', 'RETIRED'],
  })
  status: string;

  @ApiProperty()
  pricePerMinute: number;

  @ApiProperty({ required: false })
  stationId?: string;
}
