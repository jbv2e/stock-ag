import { useEffect, useState } from "react"
import { BellIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Alert {
  id: number
  symbol: string
  targetPrice: number
  condition: "GTE" | "LTE"
  isActive: boolean
}

export function AlertList() {
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: 1, symbol: "005930", targetPrice: 80000, condition: "GTE", isActive: true }, // Mock
  ])
  const [newSymbol, setNewSymbol] = useState("")
  const [newPrice, setNewPrice] = useState("")

  const addAlert = () => {
    if (!newSymbol || !newPrice) return;
    const newAlert: Alert = {
        id: Date.now(),
        symbol: newSymbol,
        targetPrice: Number(newPrice),
        condition: "GTE", // Default for now
        isActive: true
    }
    setAlerts([...alerts, newAlert])
    setNewSymbol("")
    setNewPrice("")
    // TODO: Call API
  }

  const deleteAlert = (id: number) => {
    setAlerts(alerts.filter(a => a.id !== id))
    // TODO: Call API
  }

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle>My Alerts</CardTitle>
        <CardDescription>Manage your stock price alerts.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex space-x-2 mb-4">
            <Input 
                placeholder="Symbol (e.g. 005930)" 
                value={newSymbol} 
                onChange={e => setNewSymbol(e.target.value)}
                className="w-40"
            />
            <Input 
                placeholder="Target Price" 
                type="number"
                value={newPrice} 
                onChange={e => setNewPrice(e.target.value)}
                className="w-40"
            />
            <Button onClick={addAlert}>
                <BellIcon className="w-4 h-4 mr-2" />
                Add Alert
            </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Symbol</TableHead>
              <TableHead>Condition</TableHead>
              <TableHead>Target Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">{alert.symbol}</TableCell>
                <TableCell>{alert.condition === "GTE" ? "≥" : "≤"}</TableCell>
                <TableCell>{alert.targetPrice.toLocaleString()} KRW</TableCell>
                <TableCell>
                    <span className={alert.isActive ? "text-green-500" : "text-muted-foreground"}>
                        {alert.isActive ? "Active" : "Triggered"}
                    </span>
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => deleteAlert(alert.id)}>
                        <Trash2Icon className="w-4 h-4 text-destructive" />
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
