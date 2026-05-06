import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { Order } from 'src/commons/enums/order.enum';
import { UnitEntity } from 'src/entities/unit.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';

@Injectable()
export class UnitRepository extends Repository<UnitEntity> {
  constructor(private readonly dataSource: DataSource) {
    super(UnitEntity, dataSource.createEntityManager());
  }

  async createUnit(unit: UnitEntity) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const { unitNumber, map, visualData, additionalProperties } = unit;
      const nameExists = await this.checkUnitExists(qr, unitNumber, map.id);
      // Ensure visualData and additionalProperties are valid JSON objects/arrays before saving
      if (typeof visualData === 'string') {
        try {
          unit.visualData = JSON.parse(visualData);
        } catch (e) {
          console.log(e);

          throw new InternalServerErrorException('Invalid JSON for visualData');
        }
      }
      if (typeof additionalProperties === 'string') {
        try {
          unit.additionalProperties = JSON.parse(additionalProperties);
        } catch (e) {
          console.log(e);

          throw new InternalServerErrorException(
            'Invalid JSON for additionalProperties',
          );
        }
      }

      if (nameExists) {
        throw new InternalServerErrorException('Unit name already exists');
      }
      await qr.manager.save(unit);
      await qr.commitTransaction();
      return unit;
    } catch (error) {
      await qr.rollbackTransaction();
      console.log(error);
      throw new InternalServerErrorException('internal server error');
    } finally {
      await qr.release();
    }
  }

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<[any, any] | PromiseLike<[any, any]>> {
    try {
      const { skip, page, take } = pageOptionsDto;
      const qb = this.dataSource.createQueryBuilder(UnitEntity, 'unit');
      qb.leftJoin('unit.map', 'map');
      qb.leftJoin('unit.category', 'unitCategory');
      qb.select(['unit.id']);
      if (page && take) {
        qb.skip(skip).take(take);
      }
      qb.orderBy('unit.id', Order.DESC);
      const [data, itemCount] = await qb.getManyAndCount();
      const ids = data.map((p) => p.id);
      const qb2 = this.dataSource.createQueryBuilder(UnitEntity, 'unit');
      qb2.leftJoin('unit.map', 'map');
      qb2.leftJoin('unit.category', 'unitCategory');
      qb2
        .select([
          'map.id',
          'unit.id',
          'unit.unitNumber',
          'unit.status',
          'unit.priceOverride',
          'unitCategory.id',
          'unitCategory.imageId',
          'unitCategory.name',
          'unitCategory.basePrice',
          'map.title',
          'map.width',
          'map.height',
          'map.imageId',
        ])
        .where(ids.length ? 'unit.id IN (:...ids)' : '1=0', { ids });
      return [await qb2.getMany(), itemCount];
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async checkUnitExists(
    qr: QueryRunner,
    unitNumber: string,
    mapId: number,
  ): Promise<boolean> {
    const existingUnit = await qr.manager
      .createQueryBuilder(UnitEntity, 'unit')
      .leftJoin('unit.map', 'map')
      .where('map.id = :mapId', { mapId })
      .andWhere('LOWER(unit.unitNumber) = LOWER(:unitNumber)', { unitNumber })
      .getOne();

    return !!existingUnit;
  }
}
