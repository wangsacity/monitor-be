import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CommonBaseEntity } from './common-base.entity';
import { Expose } from 'class-transformer';
import { UnitEntity } from './unit.entity';

export class AdditionalPropertyDto {
  key: string;
  value: string;
}

@Entity('unit_categories')
export class UnitCategoryEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  public id?: number;

  @Column()
  public name?: string;

  @Column({ nullable: true })
  @Expose({ name: 'image' })
  public imageId?: number;

  @Column()
  public type?: string;

  @Column({
    type: 'numeric',
    precision: 18,
    scale: 6,
    nullable: false,
    default: 0,
  })
  @Expose({ name: 'base_price' })
  public basePrice: string;

  @Column({ type: 'jsonb', default: [] })
  additionalProperties: { key: string; value: string }[]; // Array of object: { key: string, value: any }

  @OneToMany(() => UnitEntity, (unit) => unit.category)
  units: UnitEntity[];

  @Column({ type: 'text', nullable: true })
  public description?: string;
}
