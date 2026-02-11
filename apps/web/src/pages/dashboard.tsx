import { StockCard } from "@/components/stock-card"
import { AlertList } from "@/components/alert-list"

export function Dashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your market overview.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StockCard symbol="005930" name="Samsung Electronics" />
        <StockCard symbol="000660" name="SK Hynix" />
        {/* Mock for now */}
        <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col justify-center items-center text-muted-foreground">
          <span className="text-4xl font-bold">+2.4%</span>
          <span>Portfolio Growth</span>
        </div>
      </div>

      <AlertList />
    </div>
  )
}
