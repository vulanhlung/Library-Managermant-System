import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateFinesTable1760685466594 implements MigrationInterface {
  name = 'CreateFinesTable1760685466594';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE fines (
        id INT AUTO_INCREMENT PRIMARY KEY,
        borrow_id INT NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        reason VARCHAR(255),
        status ENUM('unpaid', 'paid', 'cancelled') DEFAULT 'unpaid',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (borrow_id) REFERENCES borrow_records(id) ON DELETE CASCADE
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE fines');
  }
}
