export interface StockPrice {
  symbol: string;
  price: number;
  change: number;
  changeRate: number;
  volume: number;
  timestamp: Date;
}

export interface BrokerAdapter {
  getName(): string;
  getCurrentPrice(symbol: string): Promise<StockPrice>;
  // Future methods: getMarketIndices, getInvestorTrends, etc.
}
