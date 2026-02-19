import { Injectable } from '@nestjs/common';
import { Conversation } from 'src/domain/conversation/conversation.entity';
import { DataSource, Repository } from 'typeorm';
@Injectable()
export class ConversationRepository extends Repository<Conversation> {
    constructor(dataSource: DataSource) {
        super(Conversation, dataSource.createEntityManager());
    }

    async SaveConversation(conversation: Conversation) {
        return await this.save(conversation);
    }

    async findDirectConversation(
        user1Id: number,
        user2Id: number,
    ): Promise<Conversation | null> {
        const conversations = await this.find({
            where: {
                type: 'private' as any, // casting because type might be enum in entity but string in DB or simple comparison
            },
            relations: ['participants', 'participants.user'],
        });

        // Filter in memory to find the conversation with exactly these two users
        return (
            conversations.find((conversation) => {
                const participantIds = conversation.participants.map((p) => p.user.id);
                return (
                    participantIds.includes(user1Id) &&
                    participantIds.includes(user2Id) &&
                    participantIds.length === 2
                );
            }) || null
        );
    }

    async getUserConversations(userId: number): Promise<Conversation[]> {
        // First find conversations IDs where user is participant
        // This is a bit tricky without query builder for efficient 'join' but we can rely on relations
        // However, standard typeorm 'find' on Conversation with filtering on Relation 'participants.user.id' is supported.

        return this.find({
            where: {
                participants: {
                    user: {
                        id: userId,
                    },
                },
            },
            relations: ['lastMessage', 'participants', 'participants.user'],
            order: {
                updatedAt: 'DESC',
            },
        });
    }
}
