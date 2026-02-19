import { Module } from '@nestjs/common';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';
import { SigninController } from './sign-in.controller';
import { SigninHandler } from './sign-in.handler';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/domain/user/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'defaultSecret',
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [SigninController],
  providers: [SigninHandler, UserRepository],
})
export class SigninModule {}
