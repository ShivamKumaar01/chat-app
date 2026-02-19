import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConversationCommand } from './conversation.command';
import { ConversationRepository } from 'src/infrastructure/database/repository/conversation/conversation.repository';
import { ConversationTypeEnum } from 'src/domain/conversation/enum/conversation-type';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';
import { ConversationParticipantRepository } from 'src/infrastructure/database/repository/conversation-participant/conversation-participant.repository';

@Injectable()
export class ConversationHandler {
  constructor(
    private readonly conversationRepository: ConversationRepository,
    private readonly userRepository: UserRepository,
    private readonly participantRepository: ConversationParticipantRepository,
  ) {}

  public async handle(
    command: ConversationCommand,
    userId: number,
  ): Promise<any> {
    const { type, name, otherUserId } = command.params;

    if (type === ConversationTypeEnum.PRIVATE) {
      if (!otherUserId) {
        throw new BadRequestException(
          'otherUserId is required for private conversations',
        );
      }
      if (userId === otherUserId) {
        throw new BadRequestException('You cannot chat with yourself');
      }

      const existingConversation =
        await this.conversationRepository.findDirectConversation(
          userId,
          otherUserId,
        );

      if (existingConversation) {
        return existingConversation;
      }

      const conversation = this.conversationRepository.create({
        type: ConversationTypeEnum.PRIVATE,
        name: 'private_chat',
      });
      const savedConversation =
        await this.conversationRepository.SaveConversation(conversation);

      const user1 = await this.userRepository.findOneBy({ id: userId });
      const user2 = await this.userRepository.findOneBy({ id: otherUserId });

      if (!user1 || !user2) {
        throw new NotFoundException('User not found');
      }

      await this.participantRepository.save([
        { conversation: savedConversation, user: user1 },
        { conversation: savedConversation, user: user2 },
      ]);

      return savedConversation;
    } else {
      const conversation = this.conversationRepository.create({
        type: type,
        name: name || 'New Group',
      });
      const savedConversation =
        await this.conversationRepository.SaveConversation(conversation);

      const creator = await this.userRepository.findOneBy({ id: userId });
      if (creator) {
        await this.participantRepository.save({
          conversation: savedConversation,
          user: creator,
          isAdmin: true,
        });
      }

      return savedConversation;
    }
  }

  public async getConversations(userId: number): Promise<any> {
    return this.conversationRepository.getUserConversations(userId);
  }
}
