import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stock } from './entities/stock.entity';
import { KoreaInvestmentAdapter } from '../broker/adapters/korea-investment.adapter';

@Injectable()
export class StockService {
  constructor(
    @InjectRepository(Stock)
    private stockRepository: Repository<Stock>,
    private brokerAdapter: KoreaInvestmentAdapter,
  ) {}

  async findBySymbol(symbol: string): Promise<Stock> {
    const stock = await this.stockRepository.findOne({ where: { symbol } });
    if (!stock) {
      // If not in DB, try to fetch minimal info (or just create placeholder if valid)
      // For now, let's assume we maintain the stock list or fetch validation from broker
      // Note: In a real app we might want to "search" the broker API to populate this
      
      // Temporary: auto-create if not found but price fetch works (Lazy Registration)
      try {
        const priceInfo = await this.brokerAdapter.getCurrentPrice(symbol);
        const newStock = this.stockRepository.create({
            symbol: symbol,
            name: symbol, // Only basic info available from price endpoint sometimes, might need separate info endpoint
            market: 'UNKNOWN'
        });
        return await this.stockRepository.save(newStock);
      } catch (e) {
         throw new NotFoundException(`Stock ${symbol} not found`);
      }
    }
    return stock;
  }

  async getPrice(symbol: string) {
    return await this.brokerAdapter.getCurrentPrice(symbol);
  }
}
