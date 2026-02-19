import { Module } from '@nestjs/common';
import { SignupController } from './sign-up.controller';
import { SignupHandler } from './sign-up.handler';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';

@Module({
  controllers: [SignupController],
  providers: [SignupHandler, UserRepository],
})
export class SignupModule {}
