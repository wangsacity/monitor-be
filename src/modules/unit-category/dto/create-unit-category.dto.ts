import {
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
  ValidateNested,
  IsNotEmpty,
} from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { AdditionalPropertyDto } from 'src/entities/unit-category.entity';

export class CreateUnitCategoryDto {
  @IsNotEmpty()
  @IsString()
  public name: string;

  @IsOptional()
  @IsNumber()
  @Expose({ name: 'image_id' })
  public imageId?: number;

  @IsNotEmpty()
  @IsString()
  public type: string;

  @IsNotEmpty()
  @IsString()
  @Expose({ name: 'base_price' })
  public basePrice: string = '0';

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AdditionalPropertyDto)
  @Expose({ name: 'additional_properties' })
  additionalProperties?: AdditionalPropertyDto[]; // Array of object: { key: string, value: string }

  @IsOptional()
  @IsString()
  public description?: string = '';
}
