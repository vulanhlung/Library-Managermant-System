import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateReturnRecordsTable1761035885105 implements MigrationInterface {
    name = 'CreateReturnRecordsTable1761035885105';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
          CREATE TABLE return_records (
            id INT AUTO_INCREMENT PRIMARY KEY,
            borrow_record_id INT NOT NULL,
            processed_by INT,
            processed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            notes TEXT,
            FOREIGN KEY (borrow_record_id) REFERENCES borrow_records(id) ON DELETE CASCADE,
            FOREIGN KEY (processed_by) REFERENCES users(id)
      );
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query('DROP TABLE return_records');
    }

}
