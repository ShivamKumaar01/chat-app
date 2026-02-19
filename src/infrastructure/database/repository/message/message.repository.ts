import { Injectable } from '@nestjs/common';
import { Message } from 'src/domain/message/message.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class MessageRepository extends Repository<Message> {
  constructor(dataSource: DataSource) {
    super(Message, dataSource.createEntityManager());
  }

  async getMessagesByConversationId(
    conversationId: number,
    page: number = 1,
    limit: number = 20,
  ): Promise<Message[]> {
    return this.find({
      where: { conversation: { id: conversationId } },
      order: { createdAt: 'DESC' },
      take: limit,
      skip: (page - 1) * limit,
      relations: ['sender'],
    });
  }
}
