import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { Order } from 'src/commons/enums/order.enum';
import { MapEntity } from 'src/entities/maps.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';

@Injectable()
export class MapRepository extends Repository<MapEntity> {
  constructor(private readonly dataSource: DataSource) {
    super(MapEntity, dataSource.createEntityManager());
  }

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<[any, any] | PromiseLike<[any, any]>> {
    try {
      const { skip, page, take } = pageOptionsDto;
      const qb = this.dataSource.createQueryBuilder(MapEntity, 'map');
      qb.leftJoin('map.units', 'unit');
      qb.leftJoin('unit.category', 'unitCategory');
      qb.select(['map.id']);
      if (page && take) {
        qb.skip(skip).take(take);
      }
      qb.orderBy('map.id', Order.DESC);
      const [data, itemCount] = await qb.getManyAndCount();
      const ids = data.map((p) => p.id);
      const qb2 = this.dataSource.createQueryBuilder(MapEntity, 'map');
      qb2.leftJoin('map.units', 'unit');
      qb2.leftJoin('unit.category', 'unitCategory');
      qb2
        .select([
          'map.id',
          'unit.id',
          'unitCategory.id',
          'unitCategory.imageId',
          'unitCategory.basePrice',
          'map.title',
          'map.width',
          'map.height',
          'map.imageId',
          'map.description',
        ])
        .where(ids.length ? 'map.id IN (:...ids)' : '1=0', { ids });
      return [await qb2.getMany(), itemCount];
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async createMap(map: MapEntity) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const { title } = map;
      const nameExists = await this.checkMapNameExists(qr, title);
      if (nameExists) {
        throw new InternalServerErrorException('Map title already exists');
      }
      await qr.manager.save(map);
      await qr.commitTransaction();
      return map;
    } catch (error) {
      await qr.rollbackTransaction();
      console.log(error);
      throw new InternalServerErrorException('internal server error');
    } finally {
      await qr.release();
    }
  }

  async checkMapNameExists(qr: QueryRunner, title: string): Promise<boolean> {
    const existingMap = await qr.manager
      .createQueryBuilder(MapEntity, 'map')
      .where('LOWER(map.title) = LOWER(:title)', { title })
      .getOne();

    return !!existingMap;
  }
}
