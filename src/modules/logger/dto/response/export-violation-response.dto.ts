import { Expose } from 'class-transformer';
import { UserEntity } from 'src/entities/user.entity';

export class ExportViolationResponseDto {
  public user: UserEntity | null;

  public date: Date | null;

  @Expose({ name: 'when_from_now' })
  public whenFromNow: string | null;
}
