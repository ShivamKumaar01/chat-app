import type { Request, Response } from 'express';
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ConversationValidator } from './conversation.validator';
import { ConversationCommand } from './conversation.command';
import { ConversationHandler } from './conversation.handler';
import { JwtAuthGuard } from '../auth/sign-in/jwt.guard';

@Controller('/conversations')
@UseGuards(JwtAuthGuard)
export class ConversationController {
  constructor(private readonly handler: ConversationHandler) { }

  @Post()
  async handle(
    @Body() body: ConversationValidator,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    const user = req['user'];
    const command = new ConversationCommand(body);
    const result = await this.handler.handle(command, user.id);
    return res.status(HttpStatus.CREATED).json(result);
  }

  @Get()
  async getConversations(@Res() res: Response, @Req() req: Request) {
    const user = req['user'] as any;
    const conversations = await this.handler.getConversations(user.id);
    return res.status(HttpStatus.OK).json(conversations);
  }
}
