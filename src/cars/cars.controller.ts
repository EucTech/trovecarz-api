import { Controller, Get, Param, Query } from '@nestjs/common';
import { CarsService } from './cars.service';
import { FindCarsDto } from './dto/find-cars.dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.carsService.findOne(+id);
  }

  @Get()
  findAll(@Query() query: FindCarsDto) {
    return this.carsService.findAll(query);
  }
}
