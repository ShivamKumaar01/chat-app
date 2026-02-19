import { Injectable } from '@nestjs/common';
import { ConversationParticipant } from 'src/domain/conversation-participant/conversation-participant.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class ConversationParticipantRepository extends Repository<ConversationParticipant> {
  constructor(dataSource: DataSource) {
    super(ConversationParticipant, dataSource.createEntityManager());
  }
}
