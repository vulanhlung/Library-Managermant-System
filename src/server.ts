import 'reflect-metadata';
import 'dotenv/config';
import { AppDataSource } from '../ormconfig';
import app from './app';

const PORT = Number(process.env.PORT) || 3000;

(async () => {
  await AppDataSource.initialize();
  // await verifyMail();
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})().catch((err) => {
  console.error('❌ Bootstrap error:', err);
  process.exit(1);
});
