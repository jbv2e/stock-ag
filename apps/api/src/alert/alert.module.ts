import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertService } from './alert.service';
import { PriceAlert } from './entities/price-alert.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PriceAlert])],
  providers: [AlertService],
  exports: [AlertService],
})
export class AlertModule {}
