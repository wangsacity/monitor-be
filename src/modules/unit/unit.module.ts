import { Module } from '@nestjs/common';
import { UnitService } from './unit.service';
import { UnitController } from './unit.controller';
import { UnitRepository } from 'src/repositories/unit.repository';

@Module({
  controllers: [UnitController],
  providers: [UnitService, UnitRepository],
})
export class UnitModule {}
