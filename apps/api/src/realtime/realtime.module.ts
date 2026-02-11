import { Module } from '@nestjs/common';
import { StockGateway } from './stock.gateway';
import { RealtimeService } from './realtime.service';
import { BrokerModule } from '../broker/broker.module';

@Module({
  imports: [BrokerModule],
  providers: [StockGateway, RealtimeService],
  exports: [RealtimeService],
})
export class RealtimeModule {}
