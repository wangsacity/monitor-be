import { Expose } from 'class-transformer';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateMapDto {
  @IsNotEmpty()
  @IsString()
  public title: string;

  @IsNotEmpty()
  @IsNumber()
  public width: number;

  @IsNotEmpty()
  @IsNumber()
  public height: number;

  @IsNotEmpty()
  @IsNumber()
  @Expose({ name: 'image_id' })
  public imageId: number;

  @IsOptional()
  @IsString()
  public description?: string;
}
