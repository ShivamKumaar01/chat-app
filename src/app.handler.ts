import { Injectable } from '@nestjs/common';

@Injectable()
export class AppHandler {
  handle(): string {
    return 'This is a Chat application';
  }
}
