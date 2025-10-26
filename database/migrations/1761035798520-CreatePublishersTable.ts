import { query } from "express";
import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePublishersTable1761035798520 implements MigrationInterface {
    name = 'CreatePublishersTable1761035798520';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
          CREATE TABLE publishers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            address VARCHAR(255),
            phone VARCHAR(50),
            email VARCHAR(100),
            website VARCHAR(150),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query('DROP TABLE publishers');
    }

}
