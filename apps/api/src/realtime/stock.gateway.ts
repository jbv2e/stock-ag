import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: 'stock',
})
export class StockGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(StockGateway.name);
  private activeSymbols = new Set<string>();

  getActiveSymbols(): string[] {
    return Array.from(this.activeSymbols);
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe')
  handleSubscribe(
    @MessageBody() symbol: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(symbol);
    this.activeSymbols.add(symbol);
    this.logger.log(`Client ${client.id} subscribed to ${symbol}`);
    return { event: 'subscribed', data: symbol };
  }

  @SubscribeMessage('unsubscribe')
  handleUnsubscribe(
    @MessageBody() symbol: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(symbol);
    this.logger.log(`Client ${client.id} unsubscribed from ${symbol}`);
    return { event: 'unsubscribed', data: symbol };
  }

  // Method to broadcast price updates to specific rooms (symbols)
  broadcastPriceUpdate(symbol: string, priceData: any) {
    this.server.to(symbol).emit('price-update', priceData);
  }
}
