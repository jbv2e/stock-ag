import { StockCard } from "@/components/stock-card"
import { AlertList } from "@/components/alert-list"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8 flex flex-col items-center space-y-8">
      <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text">
        Stock Alert Pro
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StockCard symbol="005930" name="Samsung Electronics" />
        <StockCard symbol="000660" name="SK Hynix" />
      </div>

      <AlertList />

      <div className="text-muted-foreground text-sm">
        Connects to ws://localhost:3000/stock
      </div>
    </div>
  )
}

export default App
