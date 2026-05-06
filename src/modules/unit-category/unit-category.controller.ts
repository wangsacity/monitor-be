import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { UnitCategoryService } from './unit-category.service';
import { CreateUnitCategoryDto } from './dto/create-unit-category.dto';
import { UpdateUnitCategoryDto } from './dto/update-unit-category.dto';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';

@Controller('unit-category')
export class UnitCategoryController {
  constructor(private readonly unitCategoryService: UnitCategoryService) {}

  @Post('create')
  create(@Body() createUnitCategoryDto: CreateUnitCategoryDto) {
    return this.unitCategoryService.create(createUnitCategoryDto);
  }

  @Get('list')
  findAll(@Query() pageDto: PageOptionsDto) {
    return this.unitCategoryService.findAll(pageDto);
  }

  @Get('detail/:id')
  findOne(@Param('id') id: string) {
    return this.unitCategoryService.findOne(+id);
  }

  @Patch('update/:id')
  update(
    @Param('id') id: string,
    @Body() updateUnitCategoryDto: UpdateUnitCategoryDto,
  ) {
    return this.unitCategoryService.update(+id, updateUnitCategoryDto);
  }

  @Delete('remove/:id')
  remove(@Param('id') id: string) {
    return this.unitCategoryService.remove(+id);
  }
}
