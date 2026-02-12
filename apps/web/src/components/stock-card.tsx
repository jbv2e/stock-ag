import { useEffect, useState } from "react"
import { ArrowUpIcon, BellIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { socket } from "@/lib/socket"
import { cn } from "@/lib/utils"

interface PriceData {
  price: number
  change: number
  changeRate: number
  volume: number
  timestamp: string
}

interface StockCardProps {
  symbol: string
  name: string
}

export function StockCard({ symbol, name }: StockCardProps) {
  const [data, setData] = useState<PriceData | null>(null)
//   const [prevBase, setPrevBase] = useState<number | null>(null)
  const [flash, setFlash] = useState<"green" | "red" | null>(null)
  const [isConnected, setIsConnected] = useState(socket.connected)

  useEffect(() => {
    function onConnect() {
      setIsConnected(true)
      console.log('Connected to WS');
      // Subscribe to symbol
      socket.emit("subscribe", symbol)
    }

    function onDisconnect() {
        setIsConnected(false)
        console.log('Disconnected from WS');
    }

    function onPriceUpdate(newData: any) {
    //   console.log("Price update:", newData)
      // Expecting { code, price, ... }
      if (typeof newData === 'string') {
        // Handle mock if it sends string
        return 
      }
      
      const newPrice = Number(newData.price) || Number(newData.currentPrice)
      
      setData((prev) => {
        // Flash effect logic
        if (prev?.price && newPrice > prev.price) setFlash("green")
        else if (prev?.price && newPrice < prev.price) setFlash("red")
        return {
            price: newPrice,
            change: 0, // Mock or calc
            changeRate: 0, // Mock or calc
            volume: 0,
            timestamp: new Date().toLocaleTimeString()
        }
      })

      // Reset flash
      setTimeout(() => setFlash(null), 500)
    }

    // Bind events
    socket.on("connect", onConnect)
    socket.on("disconnect", onDisconnect)
    socket.on("price-update", onPriceUpdate)

    // Initial check
    if (socket.connected) {
        onConnect();
    } else {
        socket.connect(); 
    }

    return () => {
      socket.off("connect", onConnect)
      socket.off("disconnect", onDisconnect)
      socket.off("price-update", onPriceUpdate)
      socket.emit("unsubscribe", symbol)
    }
  }, [symbol])

  return (
    <Card className={cn("w-[350px] transition-colors duration-500", 
        flash === "green" && "border-green-500 bg-green-500/10",
        flash === "red" && "border-red-500 bg-red-500/10"
    )}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
            {name}
            <span className={cn("text-xs font-normal px-2 py-1 rounded-full", isConnected ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500")}>
                {isConnected ? `Live` : 'Offline'}
            </span>
        </CardTitle>
        <CardDescription>{symbol}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-2">
            <span className="text-4xl font-bold">
                {data ? data.price.toLocaleString() : "Loading..."} <span className="text-lg font-normal text-muted-foreground">KRW</span>
            </span>
            {data && (
                <div className="flex items-center space-x-2 text-sm">
                    <span className="flex items-center text-red-500">
                        <ArrowUpIcon className="w-4 h-4 mr-1" />
                        +1.2% (Mock)
                    </span>
                    <span className="text-muted-foreground">Volume: 10,234</span>
                </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" className="w-full">
            <BellIcon className="w-4 h-4 mr-2" />
            Set Alert
        </Button>
      </CardFooter>
    </Card>
  )
}
