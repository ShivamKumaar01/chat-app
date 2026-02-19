import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { MessageCommand } from './message.command';
import { MessageRepository } from 'src/infrastructure/database/repository/message/message.repository';
import { ConversationRepository } from 'src/infrastructure/database/repository/conversation/conversation.repository';
import { ConversationParticipantRepository } from 'src/infrastructure/database/repository/conversation-participant/conversation-participant.repository';
import { SocketService } from 'src/infrastructure/database/socket/socket.service';

@Injectable()
export class MessageHandler {
  constructor(
    private readonly messageRepository: MessageRepository,
    private readonly conversationRepository: ConversationRepository,
    private readonly participantRepository: ConversationParticipantRepository,
    private readonly socketService: SocketService,
  ) {}

  public async handleSendMessage(
    command: MessageCommand,
    userId: number,
  ): Promise<any> {
    const { conversationId, content, type, mediaUrl } = command.params;

    // 1. Check if conversation exists
    const conversation = await this.conversationRepository.findOne({
      where: { id: conversationId },
      relations: ['participants', 'participants.user'],
    });

    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    // 2. Check if user is a participant
    const isParticipant = conversation.participants.some(
      (p) => p.user.id === userId,
    );
    if (!isParticipant) {
      throw new UnauthorizedException(
        'You are not a participant in this conversation',
      );
    }

    const sender = conversation.participants.find(
      (p) => p.user.id === userId,
    )?.user;
    if (!sender) throw new UnauthorizedException('User not found');

    // 3. Create and Save Message
    const message = this.messageRepository.create({
      content,
      type,
      mediaUrl,
      conversation,
      sender,
    });

    const savedMessage = await this.messageRepository.save(message);

    // 4. Update Conversation Last Message
    conversation.lastMessage = savedMessage;
    await this.conversationRepository.save(conversation);

    // 5. Emit Socket Event (Optional but good for real-time consistency)
    // The SocketService expects a Socket client, but here we are in REST API.
    // Ideally, we'd have a method in SocketService to emit to a room/users without a client socket.
    // For now, let's skip direct socket emission from here or assume the client will also emit via socket,
    // OR we can use the server instance if exposed.
    // Given the previous setup, SocketService logic was tightly coupled to Gateway.
    // We will stick to REST response for now.

    return savedMessage;
  }

  public async getMessages(
    conversationId: number,
    userId: number,
    page: number = 1,
    limit: number = 20,
  ): Promise<any> {
    // Check participation
    const participant = await this.participantRepository.findOne({
      where: { conversation: { id: conversationId }, user: { id: userId } },
    });

    if (!participant) {
      throw new UnauthorizedException(
        'You are not a participant in this conversation',
      );
    }

    return this.messageRepository.getMessagesByConversationId(
      conversationId,
      page,
      limit,
    );
  }
}
