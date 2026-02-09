import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { StockGateway } from './stock.gateway';
// import { AlertService } from '../alert/alert.service'; // Circular dependency risk, better use event emitter or separate processor
// For now, we'll keep it simple. If AlertService triggers notifications, we might inject it or NotificationService directly.

@Injectable()
export class RealtimeService implements OnModuleInit {
  private readonly logger = new Logger(RealtimeService.name);

  constructor(
    private stockGateway: StockGateway,
    // private alertService: AlertService, 
  ) {}

  onModuleInit() {
    // In a real scenario with Redis Pub/Sub:
    // this.redisClient.subscribe('price_updates', (message) => { ... });
    
    // For MVP/Demo without actual Redis Publisher yet (since Broker Adapter is just REST for now),
    // we might simulate price updates or rely on polling (as backup) to trigger this.
    // Or, BrokerAdapter calls this service when it fetches new data.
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
