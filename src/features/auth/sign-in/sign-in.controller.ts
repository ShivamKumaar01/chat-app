import type { Response } from 'express';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { SigninValidator } from './sign-in.validator';
import { SigninHandler } from './sign-in.handler';

@Controller('/signin')
export class SigninController {
  constructor(private readonly handler: SigninHandler) {}

  @Post()
  async handle(@Body() body: SigninValidator, @Res() res: Response) {
    const result = await this.handler.handle(body);

    res.cookie('accessToken', result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(HttpStatus.OK).json({
      message: 'User logged in successfully',
      user: result.user,
    });
  }
}
