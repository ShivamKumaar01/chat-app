import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../auth/sign-in/jwt.guard';
import { MessageController } from './message.controller';
import { MessageHandler } from './message.handler';
import { MessageRepository } from 'src/infrastructure/database/repository/message/message.repository';
import { ConversationRepository } from 'src/infrastructure/database/repository/conversation/conversation.repository';
import { ConversationParticipantRepository } from 'src/infrastructure/database/repository/conversation-participant/conversation-participant.repository';
import { SocketModule } from 'src/infrastructure/database/socket/socket.module';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'defaultSecret',
    }),
    SocketModule,
  ],
  controllers: [MessageController],
  providers: [
    MessageHandler,
    MessageRepository,
    ConversationRepository,
    ConversationParticipantRepository,
    JwtAuthGuard,
  ],
})
export class MessageModule {}
