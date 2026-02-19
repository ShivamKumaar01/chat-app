import { Module } from '@nestjs/common';
import { ConversationController } from './conversation.controller';
import { ConversationHandler } from './conversation.handler';
import { ConversationRepository } from 'src/infrastructure/database/repository/conversation/conversation.repository';
import { JwtAuthGuard } from '../auth/sign-in/jwt.guard';
import { JwtModule } from '@nestjs/jwt';
import { ConversationParticipantRepository } from 'src/infrastructure/database/repository/conversation-participant/conversation-participant.repository';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'defaultSecret',
    }),
  ],
  controllers: [ConversationController],
  providers: [
    ConversationHandler,
    ConversationRepository,
    ConversationParticipantRepository,
    UserRepository,
    JwtAuthGuard,
  ],
})
export class ConversationModule {}
