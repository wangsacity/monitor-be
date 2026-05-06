import { Injectable } from '@nestjs/common';
import { CreateUnitCategoryDto } from './dto/create-unit-category.dto';
import { UpdateUnitCategoryDto } from './dto/update-unit-category.dto';
import { UnitCategoryEntity } from 'src/entities/unit-category.entity';
import { UnitCategoryRepository } from 'src/repositories/unit-category.repository';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { PageMetaDto } from 'src/commons/dto/page-meta.dto';
import { PageDto } from 'src/commons/dto/page.dto';
import { MapEntity } from 'src/entities/maps.entity';

@Injectable()
export class UnitCategoryService {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}

  create(createUnitCategoryDto: CreateUnitCategoryDto) {
    const {
      basePrice,
      name,
      type,
      additionalProperties,
      description,
      imageId,
    } = createUnitCategoryDto;
    const unitCategory = new UnitCategoryEntity();
    unitCategory.basePrice = basePrice;
    unitCategory.name = name;
    unitCategory.type = type;
    unitCategory.additionalProperties = additionalProperties;
    unitCategory.description = description;
    unitCategory.imageId = imageId;

    return this.unitCategoryRepository.saveCategory(unitCategory);
  }

  async findAll(pageDto: PageOptionsDto) {
    const [data, itemCount] =
      await this.unitCategoryRepository.findAll(pageDto);
    const pageMetaDto = new PageMetaDto({ pageOptionsDto: pageDto, itemCount });
    return new PageDto(data, pageMetaDto);
  }

  async findOne(id: number) {
    const unitCategory = await this.unitCategoryRepository.findOne({
      where: { id },
      relations: { units: true },
    });
    const maps = await this.unitCategoryRepository.manager.find(MapEntity, {
      where: {
        units: {
          category: {
            id: id,
          },
        },
      },
      relations: {
        units: true,
      },
      select: {
        id: true,
        title: true,
        units: {
          imageId: true,
          id: true,
          unitNumber: true,
        },
      },
    });
    return { unit_category: unitCategory, maps };
  }

  async update(id: number, updateUnitCategoryDto: UpdateUnitCategoryDto) {
    const unitCategory = await this.unitCategoryRepository.findOne({
      where: { id },
      select: { id: true },
    });
    if (!unitCategory) {
      throw new Error(`UnitCategory with id ${id} not found`);
    }

    Object.assign(unitCategory, updateUnitCategoryDto);

    return this.unitCategoryRepository.saveCategory(unitCategory);
  }

  remove(id: number) {
    return `This action removes a #${id} unitCategory`;
  }
}
