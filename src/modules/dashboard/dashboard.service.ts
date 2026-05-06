import { Injectable } from '@nestjs/common';
import { UnitStatus } from 'src/commons/enums/unit-status.enum';
import { MapEntity } from 'src/entities/maps.entity';
import { UnitCategoryEntity } from 'src/entities/unit-category.entity';
import { UnitEntity } from 'src/entities/unit.entity';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(private readonly datasource: DataSource) {}

  async getDashboardData() {
    const manager = this.datasource.createEntityManager();
    const totalUnits = await manager.count(UnitEntity);
    const totalSoldUnits = await manager.count(UnitEntity, {
      where: { status: UnitStatus.SOLD },
    });
    const totalMaps = await manager.count(MapEntity);
    const totalCategoryUnits = await manager.count(UnitCategoryEntity);

    return { totalUnits, totalMaps, totalCategoryUnits, totalSoldUnits };
  }
}
