import { Module } from '@nestjs/common';
import { UnitCategoryService } from './unit-category.service';
import { UnitCategoryController } from './unit-category.controller';
import { UnitCategoryRepository } from 'src/repositories/unit-category.repository';
import { ImageService } from '../image/image.service';
import { ImageLinkRepository } from 'src/repositories/image-link.repository';
import { MinioService } from 'src/minio.service';
import { ImageRepository } from 'src/repositories/image.repository';

@Module({
  controllers: [UnitCategoryController],
  providers: [UnitCategoryService, UnitCategoryRepository, ImageService, ImageLinkRepository, MinioService, ImageRepository],
})
export class UnitCategoryModule { }
