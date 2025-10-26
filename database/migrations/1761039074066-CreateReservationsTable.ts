import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateReservationsTable1761039074066 implements MigrationInterface {
  name = 'CreateReservationsTable1761039074066';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE reservations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        book_id INT NOT NULL,
        reserve_date DATETIME DEFAULT CURRENT_TIMESTAMP,
        expires_at DATETIME,
        status ENUM('pending', 'approved', 'cancelled', 'expired') DEFAULT 'pending',
        note VARCHAR(255),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (book_id) REFERENCES books(id)
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE reservations');
  }
}
