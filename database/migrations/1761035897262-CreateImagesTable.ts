import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateImagesTable1761035897262 implements MigrationInterface {
    name = 'CreateImagesTable1761035897262';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
          CREATE TABLE images (
            id INT AUTO_INCREMENT PRIMARY KEY,
            public_id VARCHAR(255) NOT NULL,      -- ID trên Cloudinary
            url VARCHAR(500) NOT NULL,            -- link ảnh
            format VARCHAR(50),                   -- jpg, png, webp...
            resource_type VARCHAR(50),            -- image / video
            bytes INT,                            -- dung lượng
            width INT,
            height INT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query('DROP TABLE images');
    }

}
