import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Car } from './entities/car.entity';
import { FindCarsDto } from './dto/find-cars.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class CarsService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Car)
    private carRepository: Repository<Car>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.carRepository.count();
    if (count === 0) {
      const filePath = path.join(process.cwd(), 'seed-data', 'cars.json');
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8');
        const cars = JSON.parse(raw);
        await this.carRepository.save(cars);
        console.log(`Seeded ${cars.length} cars!`);
      }
    }
  }

  async findAll(query: FindCarsDto) {
    const { page = 1, limit = 12, sort, ...filters } = query;
    const qb = this.carRepository.createQueryBuilder('car');

    // SQLite case-insensitive search
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== undefined && filters[key] !== '') {
        qb.andWhere(`LOWER(car.${key}) LIKE LOWER(:${key})`, {
          [key]: `%${filters[key]}%`,
        });
      }
    });

    // Sorting
    if (sort) {
      sort.split(',').forEach((part) => {
        const [field, dir] = part.split(':');
        qb.addOrderBy(
          `car.${field}`,
          dir?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC',
        );
      });
    } else {
      qb.orderBy('car.createdAt', 'DESC');
    }

    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number) {
    return this.carRepository.findOne({ where: { id } });
  }
}
