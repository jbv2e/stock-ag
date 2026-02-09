import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Stock } from '../../stock/entities/stock.entity';

@Entity('price_alerts')
export class PriceAlert {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string; // Temporarily just string, will link to User entity later

  @Column()
  stockId: number;

  @ManyToOne(() => Stock, { eager: true })
  @JoinColumn({ name: 'stockId' })
  stock: Stock;

  @Column({ length: 20 })
  alertType: 'above' | 'below';

  @Column('decimal', { precision: 15, scale: 2 })
  targetPrice: number;

  @Column({ default: false })
  isTriggered: boolean;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
