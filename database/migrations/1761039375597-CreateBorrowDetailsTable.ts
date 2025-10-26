import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBorrowDetailsTable1761039375597 implements MigrationInterface {
  name = 'CreateBorrowDetailsTable1761039375597';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE borrow_details (
        id INT AUTO_INCREMENT PRIMARY KEY,
        borrow_id INT NOT NULL,
        copy_id INT NOT NULL,
        quantity INT DEFAULT 1,
        status ENUM('borrowed', 'returned', 'lost') DEFAULT 'borrowed',
        note VARCHAR(255),
        FOREIGN KEY (borrow_id) REFERENCES borrow_records(id) ON DELETE CASCADE,
        FOREIGN KEY (copy_id) REFERENCES copies(id) ON DELETE CASCADE,
        UNIQUE (borrow_id, copy_id)
      ); 
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE borrow_details');
  }
}
