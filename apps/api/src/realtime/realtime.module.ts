import { Module } from '@nestjs/common';
import { StockGateway } from './stock.gateway';
import { RealtimeService } from './realtime.service';

@Module({
  providers: [StockGateway, RealtimeService],
  exports: [RealtimeService],
})
export class RealtimeModule {}
