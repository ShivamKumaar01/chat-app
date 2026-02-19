import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { MessageType } from 'src/domain/message/enum/message-type.enum';

export class MessageValidator {
  @IsInt()
  @IsNotEmpty()
  conversationId: number;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsEnum(MessageType)
  @IsOptional()
  type: MessageType = MessageType.TEXT;

  @IsString()
  @IsOptional()
  mediaUrl?: string;
}
