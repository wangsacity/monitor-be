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
import { MapService } from './map.service';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';

@Controller('map')
export class MapController {
  constructor(private readonly mapService: MapService) {}

  @Post('create')
  create(@Body() createMapDto: CreateMapDto) {
    return this.mapService.create(createMapDto);
  }

  @Get('list')
  findAllList(@Query() pageOptionsDto: PageOptionsDto) {
    return this.mapService.findList(pageOptionsDto);
  }

  @Get('list/all')
  findAll() {
    return this.mapService.findAll();
  }

  @Get('detail/:id')
  findOne(@Param('id') id: string) {
    return this.mapService.findOne(+id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateMapDto: UpdateMapDto) {
    return this.mapService.update(+id, updateMapDto);
  }

  @Delete('remove/:id')
  remove(@Param('id') id: string) {
    return this.mapService.remove(+id);
  }
}
