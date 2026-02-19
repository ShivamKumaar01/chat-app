import type { Response } from 'express';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { SignupValidator } from './sign-up.validator';
import { SignupCommand } from './sign-up.command';
import { SignupHandler } from './sign-up.handler';

@Controller('/users')
export class SignupController {
  constructor(private readonly handler: SignupHandler) {}
  @Post()
  async handle(@Body() body: SignupValidator, @Res() res: Response) {
    const command = new SignupCommand(body);
    await this.handler.handle(command);
    return res
      .status(HttpStatus.CREATED)
      .json({ message: 'user registered successfully' });
  }
}
