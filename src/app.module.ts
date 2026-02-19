import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppHandler } from './app.handler';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  dataSource,
  dataSourceOptions,
} from './infrastructure/database/ormconfig';
import { SignupModule } from './features/sign-up/sign-up.module';
import { SigninModule } from './features/auth/sign-in/sign-in.module';
import { ConversationModule } from './features/conversation/conversation.module';
import { RefreshTokenModule } from './features/auth/refresh-token/refresh-token.module';
import { SocketModule } from './infrastructure/database/socket/socket.module';
import { MessageModule } from './features/message/message.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) =>
        dataSourceOptions(configService),
      inject: [ConfigService],
      async dataSourceFactory() {
        return dataSource;
      },
    }),
    SignupModule,
    SigninModule,
    ConversationModule,
    RefreshTokenModule,
    SocketModule,
    MessageModule,
  ],

  controllers: [AppController],
  providers: [AppHandler],
})
export class AppModule {}
