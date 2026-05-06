import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CommonBaseEntity } from './common-base.entity';
import { Expose } from 'class-transformer';
import { UnitEntity } from './unit.entity';

@Entity('maps')
export class MapEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  public id?: number;

  @Column()
  public title?: string;

  @Column()
  public width?: number;

  @Column()
  public height?: number;

  @Column()
  @Expose({ name: 'image' })
  public imageId?: number;

  @OneToMany(() => UnitEntity, (unit) => unit.map)
  units: UnitEntity[];

  @Column({ type: 'text' })
  public description?: string;
}
