import { Controller, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { RefreshTokenHandler } from './refresh-token.handler';

@Controller('auth')
export class RefreshTokenController {
  constructor(private readonly handler: RefreshTokenHandler) {}

  @Post('refresh')
  async handle(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.handler.handle(request);

    response.cookie('accessToken', result.accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    });

    return { message: result.message };
  }
}
