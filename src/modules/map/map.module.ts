import { Module } from '@nestjs/common';
import { MapService } from './map.service';
import { MapController } from './map.controller';
import { MapRepository } from 'src/repositories/map.repository';

@Module({
  controllers: [MapController],
  providers: [MapService, MapRepository],
})
export class MapModule {}
