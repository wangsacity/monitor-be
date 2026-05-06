import { Test, TestingModule } from '@nestjs/testing';
import { UnitCategoryController } from './unit-category.controller';
import { UnitCategoryService } from './unit-category.service';

describe('UnitCategoryController', () => {
  let controller: UnitCategoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnitCategoryController],
      providers: [UnitCategoryService],
    }).compile();

    controller = module.get<UnitCategoryController>(UnitCategoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
