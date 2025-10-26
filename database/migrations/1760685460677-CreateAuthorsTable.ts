import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuthorsTable1760685460677 implements MigrationInterface {
  name = 'CreateAuthorsTable1760685460677';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE authors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        biography TEXT,
        birth_year YEAR
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE authors');
  }
}
