import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { JwtAuthGuard } from '../auth/sign-in/jwt.guard';
import { MessageHandler } from './message.handler';
import { MessageValidator } from './message.validator';
import { MessageCommand } from './message.command';

@Controller('/messages')
@UseGuards(JwtAuthGuard)
export class MessageController {
  constructor(private readonly handler: MessageHandler) { }

  @Post()
  async sendMessage(
    @Body() body: MessageValidator,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    const user = req['user'] as any;
    const command = new MessageCommand(body);
    const result = await this.handler.handleSendMessage(command, user.id);
    return res.status(HttpStatus.CREATED).json(result);
  }

  @Get('/:conversationId')
  async getMessages(
    @Param('conversationId', ParseIntPipe) conversationId: number,
    @Query('page', new ParseIntPipe({ optional: true })) page: number = 1,
    @Query('limit', new ParseIntPipe({ optional: true })) limit: number = 20,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    const user = req['user'];
    const result = await this.handler.getMessages(
      conversationId,
      user.id,
      page,
      limit,
    );
    return res.status(HttpStatus.OK).json(result);
  }
}
