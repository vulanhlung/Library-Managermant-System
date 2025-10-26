import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCopiesTable1761039276970 implements MigrationInterface {
    name = 'CreateCopiesTable1761039276970';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
          CREATE TABLE copies (
            id INT AUTO_INCREMENT PRIMARY KEY,
            book_id INT NOT NULL,
            barcode VARCHAR(120) UNIQUE, -- Mỗi bản sao có mã riêng
            status ENUM('available','borrowed','reserved','lost','maintenance') DEFAULT 'available',
            location VARCHAR(200),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
      );
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query('DROP TABLE copies');
    }

}
