import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { StockGateway } from './stock.gateway';
import { KoreaInvestmentAdapter } from '../broker/adapters/korea-investment.adapter';

@Injectable()
export class RealtimeService implements OnModuleInit {
  private readonly logger = new Logger(RealtimeService.name);

  constructor(
    private stockGateway: StockGateway,
    private brokerAdapter: KoreaInvestmentAdapter,
  ) {}

  onModuleInit() {
    this.startPolling();
  }

  private startPolling() {
    // Poll every 2 seconds
    setInterval(async () => {
        const symbols = this.stockGateway.getActiveSymbols();
        if (symbols.length === 0) return;

        this.logger.debug(`Polling prices for: ${symbols.join(', ')}`);
        
        for (const symbol of symbols) {
            try {
                const priceData = await this.brokerAdapter.getCurrentPrice(symbol);
                await this.handlePriceUpdate(symbol, priceData);
            } catch (error) {
                this.logger.error(`Failed to poll price for ${symbol}`, error.message);
            }
        }
    }, 2000);
  }

  // Called by BrokerAdapter (or Redis Subscriber) when new price is available
  async handlePriceUpdate(symbol: string, priceData: any) {
    this.logger.debug(`Broadcasting update for ${symbol}: ${priceData.price}`);
    
    // 1. Broadcast to WebSocket clients
    this.stockGateway.broadcastPriceUpdate(symbol, priceData);

    // 2. Trigger Alert Check (TODO: inject AlertService properly or use Events)
    // await this.alertService.checkAlerts(symbol, priceData.price);
  }
}
