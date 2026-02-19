import { Module } from '@nestjs/common';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';
import { RefreshTokenController } from './refresh-token.controller';
import { RefreshTokenHandler } from './refresh-token.handler';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [RefreshTokenController],
  providers: [RefreshTokenHandler],
})
export class RefreshTokenModule {}
