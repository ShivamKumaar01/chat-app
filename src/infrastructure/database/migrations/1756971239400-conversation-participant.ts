import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class ConversationParticipant1756971239400 implements MigrationInterface {
  name = 'ConversationParticipant1756971239400';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.createTable(
      new Table({
        name: 'conversation_participant',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'uuid',
            type: 'char',
            length: '36',
            isUnique: true,
            isNullable: false,
            default: `uuid_generate_v4()`,
          },
          {
            name: 'conversation_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'joined_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'conversation_participant',
      new TableForeignKey({
        name: 'conversation_participant_conversation_id_fkey',
        columnNames: ['conversation_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'conversation',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'conversation_participant',
      new TableForeignKey({
        name: 'conversation_participant_user_id_fkey',
        columnNames: ['user_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'user',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.query(`
      ALTER TABLE "conversation_participant"
      ADD CONSTRAINT "UQ_conversation_user"
      UNIQUE ("conversation_id", "user_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "conversation_participant"
      DROP CONSTRAINT "UQ_conversation_user"
    `);

    await queryRunner.dropForeignKey(
      'conversation_participant',
      'conversation_participant_conversation_id_fkey',
    );

    await queryRunner.dropForeignKey(
      'conversation_participant',
      'conversation_participant_user_id_fkey',
    );

    await queryRunner.dropTable('conversation_participant');
  }
}
