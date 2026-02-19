import { Controller, Get } from '@nestjs/common';
import { AppHandler } from './app.handler';

@Controller()
export class AppController {
  constructor(private readonly appService: AppHandler) {}

  @Get()
  getHello(): string {
    return this.appService.handle();
  }
}
