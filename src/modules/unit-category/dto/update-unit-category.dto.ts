import { PartialType } from '@nestjs/mapped-types';
import { CreateUnitCategoryDto } from './create-unit-category.dto';
import { Expose } from 'class-transformer';
import { IsArray, IsInt } from 'class-validator';

export class UpdateUnitCategoryDto extends PartialType(CreateUnitCategoryDto) {
        
    @Expose({ name: 'deleted_images' })
    @IsArray()
    @IsInt({ each: true })
    public deletedImages?: number[];

}
