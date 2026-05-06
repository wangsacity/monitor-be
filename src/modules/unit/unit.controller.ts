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
import { UnitService } from './unit.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';

@Controller('unit')
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  @Post('create')
  create(@Body() createUnitDto: CreateUnitDto) {
    return this.unitService.create(createUnitDto);
  }

  @Get('list')
  findAll(@Query() pageOptionsDto: PageOptionsDto) {
    return this.unitService.findAll(pageOptionsDto);
  }

  @Get('detail/:id')
  findOne(@Param('id') id: string) {
    return this.unitService.findOne(+id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateUnitDto: UpdateUnitDto) {
    return this.unitService.update(+id, updateUnitDto);
  }

  @Delete('remove/:id')
  async remove(@Param('id') id: string) {
    try {
      await this.unitService.remove(id);
      return { message: 'Unit successfully removed' };
    } catch (error) {
      // Here you might want to log the error or handle it differently depending on your use case
      // Rethrow so global exception filter can catch
      throw error;
    }
  }
}
