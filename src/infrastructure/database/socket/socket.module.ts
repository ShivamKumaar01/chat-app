import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from 'src/domain/message/message.entity';
import { Conversation } from 'src/domain/conversation/conversation.entity';
import { ConversationParticipant } from 'src/domain/conversation-participant/conversation-participant.entity';
import { User } from 'src/domain/user/user.entity';
import { SocketGateway } from './socket.gateway';
import { SocketService } from './socket.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Message,
            Conversation,
            ConversationParticipant,
            User,
        ]),
        JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '7d' },
    }),
    ],
    providers: [SocketGateway, SocketService],
    exports: [SocketService],
})
export class SocketModule { }
