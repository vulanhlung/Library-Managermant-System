import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCategoriesTable1760685461691 implements MigrationInterface {
  name = 'CreateCategoriesTable1760685461691';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE categories');
  }
}
