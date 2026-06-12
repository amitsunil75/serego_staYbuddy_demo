import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({ cors: { origin: '*' }, namespace: '/realtime' })
export class RealtimeGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  private logger = new Logger('RealtimeGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    client.emit('system:health', { status: 'Healthy', timestamp: new Date() });
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  emitSystemStatus(systemId: string, status: 'Online' | 'Offline') {
    this.server.emit('system:status', { systemId, status, timestamp: new Date() });
  }

  emitDeviceStatus(deviceId: string, status: 'Online' | 'Offline') {
    this.server.emit('device:status', { deviceId, status, timestamp: new Date() });
  }

  emitNewBooking(booking: Record<string, unknown>) {
    this.server.emit('booking:new', booking);
  }

  emitNotification(notification: Record<string, unknown>) {
    this.server.emit('notification', notification);
  }
}
