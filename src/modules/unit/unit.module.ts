import { Module } from '@nestjs/common';
import { UnitService } from './unit.service';
import { UnitController } from './unit.controller';
import { UnitRepository } from 'src/repositories/unit.repository';
import { ImageService } from '../image/image.service';
import { ImageRepository } from 'src/repositories/image.repository';
import { ImageLinkRepository } from 'src/repositories/image-link.repository';
import { MinioService } from 'src/minio.service';

@Module({
  controllers: [UnitController],
  providers: [UnitService, UnitRepository, ImageService,ImageRepository,ImageLinkRepository,MinioService],
})
export class UnitModule {}
