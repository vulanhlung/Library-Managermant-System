import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddApproveCancelToReservations1761411261793 implements MigrationInterface {
  name = 'AddApproveCancelToReservations1761411261793';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE reservations
      ADD COLUMN approved_at DATETIME NULL AFTER status,
      ADD COLUMN cancelled_at DATETIME NULL AFTER approved_at;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE reservations
      DROP COLUMN cancelled_at,
      DROP COLUMN approved_at;
    `);
  }
}
