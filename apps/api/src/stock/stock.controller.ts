import { Controller, Get, Param } from '@nestjs/common';
import { StockService } from './stock.service';

@Controller('stocks')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Get(':symbol')
  async getStock(@Param('symbol') symbol: string) {
    return this.stockService.findBySymbol(symbol);
  }

  @Get(':symbol/price')
  async getPrice(@Param('symbol') symbol: string) {
    return this.stockService.getPrice(symbol);
  }
}
