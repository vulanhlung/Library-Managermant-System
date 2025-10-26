import 'dotenv/config';
import 'reflect-metadata'; // 👈 thêm dòng này cũng được, an toàn hơn
import { DataSource } from 'typeorm';

// (tuỳ dự án bạn có modules/images,... thì import class cụ thể cũng tốt)
import { User } from '@/modules/users/entities/User';
// import { Image } from '@/modules/images/entities/Image'; // ví dụ

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USER || 'appuser', // hoặc root nếu bạn chọn root
  password: process.env.DB_PASS || 'appsecret',
  database: process.env.DB_NAME || 'library_management',
  synchronize: false,
  logging: false,
  // Cách 1: Dùng glob "đúng thư mục entities"
  entities: [
    'src/**/entities/*.{ts,js}',
  ],
  migrations: ['database/migrations/*.{ts,js}'],
});