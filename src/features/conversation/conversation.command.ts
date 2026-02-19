import { ConversationValidator } from './conversation.validator';

export class ConversationCommand {
  constructor(public readonly params: ConversationValidator) {}
}
