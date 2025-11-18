import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  make: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column()
  engine: string;

  @Column()
  type: string;

  @Column('int')
  mileage: number;

  @Column('decimal', { precision: 12, scale: 2 })
  price: number;

  @Column('text')
  description: string;

  @Column('simple-array')
  images: string[];

  @Column({ type: 'text', default: 'automatic' })
  transmission: string; // 'manual' or 'automatic'

  @Column({ type: 'text', default: 'petrol' })
  fuelType: string; // 'petrol' | 'diesel' | 'electric' | 'hybrid'

  @Column({ nullable: true })
  color?: string;

  @Column({ default: true })
  available: boolean;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  createdAt: Date;
}
