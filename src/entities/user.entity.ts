import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CommonBaseEntity } from './common-base.entity';
import { LoggerEntity } from './logger.entity';
import { RoleEnum } from './../commons/enums/role.enum';

@Entity('users')
export class UserEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  public id?: number;

  @Column()
  public name?: string;

  @Column({ unique: true, nullable: false })
  public username?: string;

  @Column({ nullable: false })
  public password?: string;

  @Column({ nullable: false, unique: true })
  public email?: string;

  @Column({ type: 'enum', enum: RoleEnum })
  public role?: RoleEnum;

  @OneToMany(() => LoggerEntity, (logger) => logger.user)
  public logs: LoggerEntity[];
}
