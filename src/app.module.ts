// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Car } from './cars/entities/car.entity';
import { CarsModule } from './cars/cars.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'trovecar.db',
      entities: [Car],
      synchronize: true, // Never use in production
    }),
    CarsModule,
  ],
})
export class AppModule {}