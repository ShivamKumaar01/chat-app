import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ConversationTypeEnum } from 'src/domain/conversation/enum/conversation-type';

export class ConversationValidator {
  @IsEnum(ConversationTypeEnum, {
    message: 'Type must be a valid conversation type',
  })
  @IsOptional()
  type: ConversationTypeEnum = ConversationTypeEnum.PRIVATE;

  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  otherUserId?: number;
}
