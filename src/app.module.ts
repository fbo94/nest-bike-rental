import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { FleetModule } from './contexts/fleet/fleet.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), FleetModule],
})
export class AppModule {}
