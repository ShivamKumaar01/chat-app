import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateSchema1771225490680 implements MigrationInterface {
  name = 'UpdateSchema1771225490680';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "conversation_participant_conversation_id_fkey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "conversation_participant_user_id_fkey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "message_sender_id_fkey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "message_conversation_id_fkey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "UQ_conversation_user"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD "isAdmin" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD "unreadCount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD "isMuted" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ADD "description" character varying(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ADD "avatarUrl" character varying(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ADD "last_message_id" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ADD CONSTRAINT "UQ_ba9e5fd8456128908d86c01c5b6" UNIQUE ("last_message_id")`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."message_type_enum" AS ENUM('TEXT', 'IMAGE', 'VIDEO', 'AUDIO', 'DOCUMENT')`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD "type" "public"."message_type_enum" NOT NULL DEFAULT 'TEXT'`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD "mediaUrl" character varying(255)`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."message_status_enum" AS ENUM('SENT', 'DELIVERED', 'READ')`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD "status" "public"."message_status_enum" NOT NULL DEFAULT 'SENT'`,
    );
    await queryRunner.query(`ALTER TABLE "message" ADD "reply_to_id" integer`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "avatarUrl" character varying(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "about" character varying(255)`,
    );
    await queryRunner.query(`ALTER TABLE "user" ADD "lastSeenAt" TIMESTAMP`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "isOnline" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ALTER COLUMN "uuid" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ALTER COLUMN "uuid" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ALTER COLUMN "name" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ALTER COLUMN "uuid" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ALTER COLUMN "sender_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_a95e949168be7b7ece1a2382fed"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "uuid"`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "uuid" character(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_a95e949168be7b7ece1a2382fed" UNIQUE ("uuid")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email")`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "phone"`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "phone" character varying(10) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "UQ_e8317bf50da00fff74b97be3afa" UNIQUE ("conversation_id", "user_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "FK_f6f41e6c7af3a1ffaab8787c2b7" FOREIGN KEY ("conversation_id") REFERENCES "conversation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "FK_999e5e614e5eb74faf4fcdb8c0d" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ADD CONSTRAINT "FK_ba9e5fd8456128908d86c01c5b6" FOREIGN KEY ("last_message_id") REFERENCES "message"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "FK_7bde54db4741c92b434f7fdd292" FOREIGN KEY ("reply_to_id") REFERENCES "message"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "FK_c0ab99d9dfc61172871277b52f6" FOREIGN KEY ("sender_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "FK_7fe3e887d78498d9c9813375ce2" FOREIGN KEY ("conversation_id") REFERENCES "conversation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "FK_7fe3e887d78498d9c9813375ce2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "FK_c0ab99d9dfc61172871277b52f6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "FK_7bde54db4741c92b434f7fdd292"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" DROP CONSTRAINT "FK_ba9e5fd8456128908d86c01c5b6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "FK_999e5e614e5eb74faf4fcdb8c0d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "FK_f6f41e6c7af3a1ffaab8787c2b7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP CONSTRAINT "UQ_e8317bf50da00fff74b97be3afa"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "phone"`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "phone" character varying(12) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_a95e949168be7b7ece1a2382fed"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "uuid"`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "uuid" character varying(36) NOT NULL DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_a95e949168be7b7ece1a2382fed" UNIQUE ("uuid")`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ALTER COLUMN "sender_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ALTER COLUMN "uuid" SET DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ALTER COLUMN "name" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" ALTER COLUMN "uuid" SET DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ALTER COLUMN "uuid" SET DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "isOnline"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "lastSeenAt"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "about"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "avatarUrl"`);
    await queryRunner.query(`ALTER TABLE "message" DROP COLUMN "reply_to_id"`);
    await queryRunner.query(`ALTER TABLE "message" DROP COLUMN "status"`);
    await queryRunner.query(`DROP TYPE "public"."message_status_enum"`);
    await queryRunner.query(`ALTER TABLE "message" DROP COLUMN "mediaUrl"`);
    await queryRunner.query(`ALTER TABLE "message" DROP COLUMN "type"`);
    await queryRunner.query(`DROP TYPE "public"."message_type_enum"`);
    await queryRunner.query(
      `ALTER TABLE "conversation" DROP CONSTRAINT "UQ_ba9e5fd8456128908d86c01c5b6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" DROP COLUMN "last_message_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" DROP COLUMN "avatarUrl"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation" DROP COLUMN "description"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP COLUMN "isMuted"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP COLUMN "unreadCount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" DROP COLUMN "isAdmin"`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "UQ_conversation_user" UNIQUE ("conversation_id", "user_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "message_conversation_id_fkey" FOREIGN KEY ("conversation_id") REFERENCES "conversation"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "message_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "conversation_participant_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "conversation_participant" ADD CONSTRAINT "conversation_participant_conversation_id_fkey" FOREIGN KEY ("conversation_id") REFERENCES "conversation"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
