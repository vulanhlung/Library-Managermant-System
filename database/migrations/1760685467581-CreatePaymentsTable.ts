import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePaymentsTable1760685467581 implements MigrationInterface {
  name = 'CreatePaymentsTable1760685467581';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        fine_id INT NOT NULL UNIQUE,
        amount DECIMAL(10,2) NOT NULL,
        payment_method ENUM('bank_transfer', 'cash') DEFAULT 'cash',
        payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
        status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'completed',
        note VARCHAR(255),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (fine_id) REFERENCES fines(id)
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE payments');
  }
}
