import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function StockList() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stocks</h1>
        <p className="text-muted-foreground">Browse and manage your favorite stocks.</p>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search symbols..." 
            className="pl-8"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder for stock list */}
        <div className="p-4 border rounded-lg bg-card text-card-foreground">
          <div className="font-medium">Samsung Electronics (005930)</div>
          <div className="text-2xl font-bold mt-2">72,500 KRW</div>
          <div className="text-sm text-green-500">+1.2%</div>
        </div>
        <div className="p-4 border rounded-lg bg-card text-card-foreground">
          <div className="font-medium">SK Hynix (000660)</div>
          <div className="text-2xl font-bold mt-2">142,000 KRW</div>
          <div className="text-sm text-red-500">-0.5%</div>
        </div>
      </div>
    </div>
  )
}
