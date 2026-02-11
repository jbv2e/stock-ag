import { useParams } from "react-router-dom"
import { StockChart } from "@/components/charts/stock-chart"
import { Button } from "@/components/ui/button"
import { BellIcon } from "lucide-react"

// Mock data for chart
const MOCK_CHART_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: `2024-01-${String(i + 1).padStart(2, '0')}`,
  price: 70000 + Math.random() * 5000 - 2500
}))

export function StockDetail() {
  const { symbol } = useParams()

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Samsung Electronics ({symbol})</h1>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-2xl font-bold">72,500 KRW</span>
            <span className="text-sm text-green-500 font-medium">+1.2%</span>
          </div>
        </div>
        <div className="flex space-x-2">
            <Button>
                <BellIcon className="w-4 h-4 mr-2" />
                Set Alert
            </Button>
        </div>
      </div>

      <div className="p-6 border rounded-xl bg-card shadow-sm">
        <h2 className="text-lg font-semibold mb-6">Price History (30 Days)</h2>
        <StockChart data={MOCK_CHART_DATA} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 border rounded-lg bg-card">
          <div className="text-sm text-muted-foreground">Market Cap</div>
          <div className="text-lg font-semibold mt-1">450T KRW</div>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="text-sm text-muted-foreground">Volume</div>
          <div className="text-lg font-semibold mt-1">12.5M</div>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <div className="text-sm text-muted-foreground">PER</div>
          <div className="text-lg font-semibold mt-1">15.2</div>
        </div>
      </div>
    </div>
  )
}
