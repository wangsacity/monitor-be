import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { UnitEntity } from 'src/entities/unit.entity';
import { UnitRepository } from 'src/repositories/unit.repository';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { PageMetaDto } from 'src/commons/dto/page-meta.dto';
import { PageDto } from 'src/commons/dto/page.dto';
import { ImageService } from '../image/image.service';
import { DataSource } from 'typeorm';

@Injectable()
export class UnitService {
  constructor(private readonly dataSource: DataSource, private readonly unitRepository: UnitRepository, private readonly imageService: ImageService) { }

  async create(createUnitDto: CreateUnitDto) {
    try {
      const {
        additionalProperties,
        categoryId,
        imageId,
        mapId,
        priceOverride,
        status,
        unitNumber,
        visualData,
      } = createUnitDto;
      const unit = new UnitEntity();
      unit.additionalProperties = additionalProperties;
      unit.imageId = imageId;
      unit.priceOverride = priceOverride;
      unit.status = status;
      unit.unitNumber = unitNumber;
      unit.visualData = visualData;
      unit.category = { id: categoryId } as any;
      unit.map = { id: mapId } as any;
      return await this.unitRepository.createUnit(unit);
    } catch (error) {
      // Optionally handle or rethrow
      throw error;
    }
  }

  async findAll(pageDto: PageOptionsDto) {
    const [data, itemCount] = await this.unitRepository.findAll(pageDto);
    const pageMetaDto = new PageMetaDto({ pageOptionsDto: pageDto, itemCount });
    return new PageDto(data, pageMetaDto);
  }
  findOne(id: string) {
    return this.unitRepository.findOne({ where: { id }, relations: { map: true } })
  }

  async update(id: string, updateUnitDto: UpdateUnitDto) {
    const qR = this.dataSource.createQueryRunner()
    try {
      await qR.connect()
      await qR.startTransaction()
      const manager = qR.manager
      const unit = await manager.findOne(UnitEntity, { where: { id }, relations: { category: true } })
      if (!unit) {
        throw new NotFoundException("Unit Not Found")
      }
      const { additionalProperties, categoryId, deletedImages, priceOverride, status, unitNumber, visualData } = updateUnitDto

      if (deletedImages.length > 0) {
        await this.imageService.deleteImages(deletedImages, qR)
      }
      const fieldsToUpdate = {
        additionalProperties,
        priceOverride,
        status,
        unitNumber,
        visualData,
      };

      for (const [key, value] of Object.entries(fieldsToUpdate)) {
        if (value !== undefined && value !== null) {
          (unit as any)[key] = value;
        }
      }

      if (categoryId) {
        unit.category.id = categoryId;
      }
      await manager.save(unit)
      await qR.commitTransaction()
      return unit
    } catch (error) {
      await qR.rollbackTransaction();
      console.log(error);
      throw new InternalServerErrorException('internal server error');
    } finally {
      await qR.release()
    }
  }

  async remove(id: string): Promise<void> {
    await this.unitRepository.softDelete(id);
  }
}
