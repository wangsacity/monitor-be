import { PartialType } from '@nestjs/mapped-types';
import { CreateUnitDto } from './create-unit.dto';
import { Expose } from 'class-transformer';
import { IsArray, IsInt } from 'class-validator';

export class UpdateUnitDto extends PartialType(CreateUnitDto) {
    
    @Expose({ name: 'deleted_images' })
    @IsArray()
    @IsInt({ each: true })
    public deletedImages?: number[];
}
