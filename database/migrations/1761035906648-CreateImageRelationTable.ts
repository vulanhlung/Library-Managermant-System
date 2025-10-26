import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateImageRelationTable1761035906648 implements MigrationInterface {
    name = 'CreateImageRelationTable1761035906648';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
          CREATE TABLE image_relations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            image_id INT NOT NULL,
            related_type ENUM('book','user','author','category','other') NOT NULL,
            related_id INT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE
      );
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query('DROP TABLE image_relations');
    }

}
