import { MessageValidator } from './message.validator';

export class MessageCommand {
  constructor(public params: MessageValidator) {}
}
