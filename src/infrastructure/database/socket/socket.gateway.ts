import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
  OnGatewayInit,
} from '@nestjs/websockets';
import { SocketService } from './socket.service';
import { Server, Socket } from 'socket.io';
import { socketConfig } from '../config/socket.config';
import { SOCKET_EVENTS } from './socket.events';
import type { SendMessageDto, targetUserPayload } from './socket.types';
import { JwtService } from '@nestjs/jwt';
import { subscribe } from 'diagnostics_channel';

@WebSocketGateway(8091, { cors: socketConfig.cors, namespace: 'events' })
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit {
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly socketService: SocketService,
    private readonly jwtService: JwtService,
  ) { }

  async afterInit(server: Server) {
    const serverSocketId = 'server-' + Date.now();
    // console.log('Socket server initialized with ID:', serverSocketId);
    this.server.emit('server-ready', { id: serverSocketId, timestamp: Date.now() });
    await server.use(async (socket: Socket, next) => {
  
  // Emit to all current clients (if any connected early)
      try {
        // console.log("socket",socket)
        const token =
          socket.handshake.auth.token ||
          socket.handshake.headers.authorization?.split(' ')[1];
          // console.log("token:", token);
        if (!token) {
          return next(new Error('Authentication error'));
        }

        const payload = await this.jwtService.verifyAsync(token);
        socket.data.user = payload;
        next();
      } catch (error) {
        next(new Error('Authentication error'));
      }
    }
  );
  }

  handleConnection(client: Socket) {
    this.socketService.handleConnection(client);
    console.log("client Connected-->:",client.id);
  }

  handleDisconnect(client: Socket) {
    this.socketService.handleDisconnect(client);
  }

  @SubscribeMessage(SOCKET_EVENTS.SEND_MESSAGE)
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: SendMessageDto,
  ) {
    return this.socketService.handleSendMessage(client, payload, this.server);
  }

  @SubscribeMessage(SOCKET_EVENTS.JOIN_CONVERSATION)
  async handleJoinConversation(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { conversationId: number },
  ) {
    return this.socketService.handleJoinConversation(
      client,
      payload.conversationId,
    );
  }

  @SubscribeMessage(SOCKET_EVENTS.CREATE_ROOM)
  async handleCreatePrivateRoom(
  @ConnectedSocket() client: Socket,
  @MessageBody() payload: targetUserPayload,
) {
  const currentUserId = client.data.user.subv // 4 from JWT
  console.log("handleCreatePrivateRoom-->:", payload);
  if (typeof payload === 'string') {
    payload = JSON.parse(payload);
    console.log("Parsed payload-->:", payload);
  }
  const targetUserId = payload.targetUserId;  // 5
  // payload = JSON.parse(payload);
  
  console.log("handleCreatePrivateRoom-->:", { currentUserId, targetUserId });
  if (!currentUserId || currentUserId === targetUserId) {
    client.emit('error', { message: 'Invalid target user' });
    return;
  }

  const roomName = [currentUserId, targetUserId].sort((a, b) => a - b).join('-');
  console.log("roomName-->:", roomName);
  const adapter = client.nsp.adapter;
  console.log("final adaptor",adapter);
  const roomSize =
  adapter.rooms.get(roomName)?.size ?? 0;
  // console.log("adaptor",this.server.sockets.adapter);
  // const roomSize =this.server.sockets.adapter.rooms.get(roomName)?.size ?? 0;
  // const roomSize =
  //   this.server.of('/events').adapter.rooms.get(roomName)?.size ?? 0;
  if (roomSize >= 2) {
    client.emit('error', { message: 'Room full (2 users max)' });
    return;
  }

  client.join(roomName);
  
  client.emit('room-created', { 
    room: roomName, 
    currentUserId, 
    targetUserId,
    members: roomSize + 1 
  });
  
  this.server.to(roomName).emit('user-joined-room', { 
    userId: currentUserId, 
    room: roomName 
  });
  
  console.log(`User ${currentUserId} joined private room: ${roomName} (size: ${roomSize + 1})`);
}
}
