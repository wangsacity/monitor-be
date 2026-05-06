import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { Order } from 'src/commons/enums/order.enum';
import { UnitCategoryEntity } from 'src/entities/unit-category.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';

@Injectable()
export class UnitCategoryRepository extends Repository<UnitCategoryEntity> {
  constructor(private readonly dataSource: DataSource) {
    super(UnitCategoryEntity, dataSource.createEntityManager());
  }

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<[any, any] | PromiseLike<[any, any]>> {
    try {
      const { skip, page, take } = pageOptionsDto;
      const qb = this.dataSource.createQueryBuilder(
        UnitCategoryEntity,
        'unitCategory',
      );
      qb.leftJoin('unitCategory.units', 'unit');
      qb.select(['unitCategory.id']);
      if (page && take) {
        qb.skip(skip).take(take);
      }
      qb.orderBy('unitCategory.id', Order.DESC);
      const [data, itemCount] = await qb.getManyAndCount();
      const ids = data.map((p) => p.id);
      const qb2 = this.dataSource.createQueryBuilder(
        UnitCategoryEntity,
        'unitCategory',
      );
      qb2.leftJoin('unitCategory.units', 'unit');
      qb2
        .select([
          'unitCategory.id',
          'unitCategory.name',
          'unitCategory.type',
          'unitCategory.basePrice',
          'unitCategory.imageId',
          'unitCategory.description',
          'unitCategory.additionalProperties',
          'unit.id',
        ])
        .where(ids.length ? 'unitCategory.id IN (:...ids)' : '1=0', { ids });
      return [await qb2.getMany(), itemCount];
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async saveCategory(unitCategory: UnitCategoryEntity) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const { name } = unitCategory;
      const nameExists = await this.checkCategoryExists(qr, name);
      if (nameExists) {
        throw new InternalServerErrorException('Category name already exists');
      }
      await qr.manager.save(unitCategory);
      await qr.commitTransaction();
      return unitCategory;
    } catch (error) {
      await qr.rollbackTransaction();
      console.log(error);
      throw new InternalServerErrorException('internal server error');
    } finally {
      await qr.release();
    }
  }

  async checkCategoryExists(qr: QueryRunner, name: string): Promise<boolean> {
    const existingCategory = await qr.manager
      .createQueryBuilder(UnitCategoryEntity, 'category')
      .where('LOWER(category.name) = LOWER(:name)', { name })
      .getOne();
    return !!existingCategory;
  }
}
