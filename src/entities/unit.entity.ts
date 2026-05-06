import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CommonBaseEntity } from './common-base.entity';
import { UnitStatus } from './../commons/enums/unit-status.enum';
import { MapEntity } from './maps.entity';
import { UnitCategoryEntity } from './unit-category.entity';
import { Expose } from 'class-transformer';

export class VisualDataDto {
  label: string;
  color: string;
  points: number[];
}

@Entity('units')
export class UnitEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Expose({ name: 'unit_number' })
  unitNumber: string;

  @Column({ type: 'enum', enum: UnitStatus, default: UnitStatus.AVAILABLE })
  status: UnitStatus;

  @Column({ nullable: true })
  @Expose({ name: 'image' })
  public imageId?: number;

  // Koordinat untuk Konva (x, y, width, height, rotation, dll)
  @Column({ type: 'jsonb', default: {} })
  @Expose({ name: 'visual_data' })
  visualData: VisualDataDto;

  // Properti unik untuk unit ini (Override)
  @Column({ type: 'jsonb', default: [] })
  @Expose({ name: 'additional_properties' })
  additionalProperties: { key: string; value: string }[];

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  @Expose({ name: 'price_override' })
  priceOverride: number;

  @ManyToOne(() => MapEntity, (map) => map.units)
  map: MapEntity;

  @ManyToOne(() => UnitCategoryEntity, (category) => category.units, {
    nullable: true,
  })
  category: UnitCategoryEntity;
}
