import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUnitCategoryDto } from './dto/create-unit-category.dto';
import { UpdateUnitCategoryDto } from './dto/update-unit-category.dto';
import { UnitCategoryEntity } from 'src/entities/unit-category.entity';
import { UnitCategoryRepository } from 'src/repositories/unit-category.repository';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { PageMetaDto } from 'src/commons/dto/page-meta.dto';
import { PageDto } from 'src/commons/dto/page.dto';
import { MapEntity } from 'src/entities/maps.entity';
import { ImageService } from '../image/image.service';
import { DataSource } from 'typeorm';

@Injectable()
export class UnitCategoryService {
  constructor(
    private readonly imageService: ImageService,
    private readonly dataSource: DataSource,
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) { }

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
    const qR = this.dataSource.createQueryRunner()
    try {
      await qR.connect()
      await qR.startTransaction()
      const manager = qR.manager
      const unitCategory = await manager.findOne(UnitCategoryEntity, { where: { id } })
      if (!unitCategory) {
        throw new NotFoundException("Unit Not Found")
      }
      const { additionalProperties, basePrice, deletedImages, description, imageId, name, type } = updateUnitCategoryDto

      if (deletedImages.length > 0) {
        await this.imageService.deleteImages(deletedImages, qR)
      }
      const fieldsToUpdate = {
        additionalProperties,
        basePrice,
        description,
        imageId,
        name,
        type,
      };

      for (const [key, value] of Object.entries(fieldsToUpdate)) {
        if (value !== undefined && value !== null) {
          (unitCategory as any)[key] = value;
        }
      }

      await manager.save(unitCategory)
      await qR.commitTransaction()
      return unitCategory
    } catch (error) {
      await qR.rollbackTransaction();
      console.log(error);
      throw new InternalServerErrorException('internal server error');
    } finally {
      await qR.release()
    }
  }

  remove(id: number) {
    return `This action removes a #${id} unitCategory`;
  }
}
