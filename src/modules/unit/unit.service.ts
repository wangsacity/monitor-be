import { Injectable } from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { UnitEntity } from 'src/entities/unit.entity';
import { UnitRepository } from 'src/repositories/unit.repository';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { PageMetaDto } from 'src/commons/dto/page-meta.dto';
import { PageDto } from 'src/commons/dto/page.dto';

@Injectable()
export class UnitService {
  constructor(private readonly unitRepository: UnitRepository) {}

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
  findOne(id: number) {
    return `This action returns a #${id} unit`;
  }

  update(id: number, updateUnitDto: UpdateUnitDto) {
    console.log(updateUnitDto);

    return `This action updates a #${id} unit`;
  }

  async remove(id: string): Promise<void> {
    await this.unitRepository.softDelete(id);
  }
}
