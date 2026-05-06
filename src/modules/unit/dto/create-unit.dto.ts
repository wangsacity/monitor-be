import { UnitStatus } from 'src/commons/enums/unit-status.enum';
import {
  IsString,
  IsEnum,
  IsArray,
  IsNumber,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { AdditionalPropertyDto } from 'src/entities/unit-category.entity';
import { VisualDataDto } from 'src/entities/unit.entity';

export class CreateUnitDto {
  @IsNotEmpty()
  @IsString()
  @Expose({ name: 'unit_number' })
  unitNumber: string;

  @IsOptional()
  @IsEnum(UnitStatus)
  status: UnitStatus;

  // Koordinat untuk Konva (x, y, width, height, rotation, dll)
  @IsNotEmpty()
  @Type(() => VisualDataDto)
  @Expose({ name: 'visual_data' })
  visualData: VisualDataDto;

  @IsNotEmpty()
  @IsNumber()
  @Expose({ name: 'image_id' })
  public imageId: number;

  @IsOptional()
  @IsArray()
  @Type(() => AdditionalPropertyDto)
  @Expose({ name: 'additional_properties' })
  additionalProperties?: AdditionalPropertyDto[];

  @IsNotEmpty()
  @IsNumber()
  @Expose({ name: 'price_override' })
  priceOverride: number;

  @IsNotEmpty()
  @IsNumber()
  @Expose({ name: 'map_id' })
  mapId: number;

  @IsNotEmpty()
  @IsNumber()
  @Expose({ name: 'category_id' })
  categoryId: number;
}
