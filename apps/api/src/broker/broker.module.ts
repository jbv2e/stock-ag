import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { KoreaInvestmentAdapter } from './adapters/korea-investment.adapter';

@Module({
  imports: [ConfigModule],
  providers: [KoreaInvestmentAdapter],
  exports: [KoreaInvestmentAdapter],
})
export class BrokerModule {}
