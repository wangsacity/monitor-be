import { Module } from '@nestjs/common';
import { UnitCategoryService } from './unit-category.service';
import { UnitCategoryController } from './unit-category.controller';
import { UnitCategoryRepository } from 'src/repositories/unit-category.repository';

@Module({
  controllers: [UnitCategoryController],
  providers: [UnitCategoryService, UnitCategoryRepository],
})
export class UnitCategoryModule {}
