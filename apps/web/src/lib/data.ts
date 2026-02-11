export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changeRate: number
}

export const MOCK_STOCKS: Stock[] = [
  { symbol: "005930", name: "Samsung Electronics", price: 72500, change: 800, changeRate: 1.12 },
  { symbol: "000660", name: "SK Hynix", price: 142000, change: -1000, changeRate: -0.70 },
  { symbol: "035420", name: "NAVER", price: 205000, change: 1500, changeRate: 0.74 },
  { symbol: "035720", name: "Kakao", price: 54300, change: -200, changeRate: -0.37 },
]
