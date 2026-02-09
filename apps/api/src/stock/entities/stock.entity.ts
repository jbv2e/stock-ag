import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { PriceAlert } from '../../alert/entities/price-alert.entity'; // Will be created later

@Entity('stocks')
export class Stock {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 20 })
  symbol: string;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 20, nullable: true })
  market: string; // KOSPI, KOSDAQ

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => PriceAlert, (alert: PriceAlert) => alert.stock)
  alerts: PriceAlert[];
}
