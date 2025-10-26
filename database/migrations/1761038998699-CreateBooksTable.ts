import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBooksTable1761038998699 implements MigrationInterface {
  name = 'CreateBooksTable1761038998699';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE books (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        author_id INT,
        category_id INT,
        publisher_id INT,                            
        published_year YEAR,
        total_copies INT DEFAULT 0,                  -- Tổng số bản sao
        available_copies INT DEFAULT 0,              -- Bản sao còn có thể mượn
        status ENUM('available', 'unavailable') DEFAULT 'available',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE SET NULL,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
        FOREIGN KEY (publisher_id) REFERENCES publishers(id) ON DELETE SET NULL
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE books');
  }
}
