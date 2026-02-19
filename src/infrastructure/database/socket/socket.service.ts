import {
  Injectable,
  NotFoundException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Server, Socket } from 'socket.io';
import { Message } from 'src/domain/message/message.entity';
import { Conversation } from 'src/domain/conversation/conversation.entity';
import { ConversationParticipant } from 'src/domain/conversation-participant/conversation-participant.entity';
import { User } from 'src/domain/user/user.entity';
import { SOCKET_EVENTS } from './socket.events';
import { SendMessageDto } from './socket.types';

@Injectable()
export class SocketService {
  private readonly logger = new Logger(SocketService.name);

  constructor(
    @InjectRepository(Message)
    private readonly messageRepo: Repository<Message>,

    @InjectRepository(Conversation)
    private readonly conversationRepo: Repository<Conversation>,

    @InjectRepository(ConversationParticipant)
    private readonly participantRepo: Repository<ConversationParticipant>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  handleConnection(client: Socket) {
    this.logger.log(`User connected: ${client.id}`);
    // console.log("client-->:", client);
    const currentUser = client.data.user as any;
    console.log("currentUser-->:", currentUser);
    if (currentUser) {
      void client.join(currentUser.sub);
      this.logger.log(`User joined personal room: ${currentUser.sub}`);
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`User disconnected: ${client.id}`);
  }

  async handleJoinConversation(client: Socket, conversationId: number) {
    const currentUser: User = client.data.user as any;
    if (!currentUser) throw new UnauthorizedException('Unauthorized');

    // Check participation
    const participant = await this.participantRepo.findOne({
      where: {
        conversation: { id: conversationId },
        user: { id: currentUser.id },
      },
      relations: ['conversation'],
    });

    if (!participant) {
      throw new UnauthorizedException('Not a participant');
    }

    const conversationUuid = participant.conversation.uuid;
    await client.join(conversationUuid);
    this.logger.log(
      `User ${currentUser.id} joined conversation room: ${conversationUuid}`,
    );
  }

  async handleSendMessage(
    client: Socket,
    payload: SendMessageDto,
    server: Server,
  ) {
    const { conversationUuid, content } = payload;

    const currentUser: User = client.data.user as any;

    if (!currentUser) {
      throw new UnauthorizedException('Unauthorized');
    }

    const conversation = await this.conversationRepo.findOne({
      where: { uuid: conversationUuid },
      relations: ['participants', 'participants.user'],
    });

    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    const isParticipant = conversation.participants.some(
      (p) => p.user.id === currentUser.id,
    );

    if (!isParticipant) {
      throw new UnauthorizedException('You are not part of this conversation');
    }

    const newMessage = this.messageRepo.create({
      content,
      sender: currentUser,
      conversation,
    });

    const savedMessage = await this.messageRepo.save(newMessage);

    // Emit to conversation room logic
    server.to(conversationUuid).emit(SOCKET_EVENTS.RECEIVE_MESSAGE, {
      content: savedMessage.content,
      conversationUuid: conversation.uuid,
      senderUuid: currentUser.uuid,
      createdAt: savedMessage.createdAt,
    });

    return {
      content: savedMessage.content,
      conversationUuid: conversation.uuid,
      senderUuid: currentUser.uuid,
      createdAt: savedMessage.createdAt,
    };
  }
}
