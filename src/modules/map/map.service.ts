import { Injectable } from '@nestjs/common';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { MapEntity } from 'src/entities/maps.entity';
import { MapRepository } from 'src/repositories/map.repository';
import { PageOptionsDto } from 'src/commons/dto/page-option.dto';
import { PageMetaDto } from 'src/commons/dto/page-meta.dto';
import { PageDto } from 'src/commons/dto/page.dto';

@Injectable()
export class MapService {
  async findAll() {
    const data = await this.mapRepository.find({
      select: { id: true, title: true },
    });
    return data;
  }

  constructor(private readonly mapRepository: MapRepository) {}

  create(createMapDto: CreateMapDto) {
    const { height, imageId, title, width, description } = createMapDto;
    const map = new MapEntity();
    map.height = height;
    map.imageId = imageId;
    map.title = title;
    map.width = width;
    map.description = description;
    this.mapRepository.createMap(map);
  }

  async findList(pageDto: PageOptionsDto) {
    const [data, itemCount] = await this.mapRepository.findAll(pageDto);
    const pageMetaDto = new PageMetaDto({ pageOptionsDto: pageDto, itemCount });
    return new PageDto(data, pageMetaDto);
  }

  async findOne(id: number) {
    // Select the map and also all related units
    const map = await this.mapRepository.findOne({
      where: { id },
      relations: { units: { category: true } },
      select: {
        // Select all attributes of map
        id: true,
        title: true,
        imageId: true,
        height: true,
        width: true,
        description: true,
        units: {
          id: true,
          visualData: true,
          priceOverride: true,
          status: true,
          additionalProperties: true,
          unitNumber: true,
          imageId: true,
          category: {
            id: true,
            name: true,
            imageId: true,
            description: true,
            type: true,
          },
        },
      },
    });
    return map;
  }

  update(id: number, updateMapDto: UpdateMapDto) {
    console.log(updateMapDto);

    return `This action updates a #${id} map`;
  }

  remove(id: number) {
    return `This action removes a #${id} map`;
  }
}
