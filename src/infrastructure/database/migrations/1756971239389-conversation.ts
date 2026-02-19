import { ConversationTypeEnum } from 'src/domain/conversation/enum/conversation-type';
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class Conversation1756971239389 implements MigrationInterface {
  name = 'Conversation1756971239389';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "conversation_type_enum" AS ENUM ('private', 'group')
    `);
    await queryRunner.createTable(
      new Table({
        name: 'conversation',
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
            name: 'type',
            type: 'conversation_type_enum',
            isNullable: false,
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: true,
          },
          {
            name: 'deleted_at',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('conversation');
    await queryRunner.query(`
    DROP TYPE "conversation_type_enum"
  `);
  }
}
