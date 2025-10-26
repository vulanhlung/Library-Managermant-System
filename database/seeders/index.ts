import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { AppDataSource } from '../../ormconfig';

// Import tất cả 16 seeder
import { seedUsers } from './001-users.seeder';
import { seedAuthors } from './002-authors.seeder';
import { seedCategories } from './003-categories.seeder';
import { seedPublishers } from './004-publishers.seeder';
import { seedBooks } from './005-books.seeder';
import { seedCopies } from './006-copies.seeder';
import { seedBorrowRecords } from './007-borrow-records.seeder';
import { seedBorrowDetails } from './008-borrow-details.seeder';
import { seedReturnRecords } from './009-return-records.seeder';
import { seedFines } from './010-fines.seeder';
import { seedPayments } from './011-payments.seeder';
import { seedReservations } from './012-reservations.seeder';
import { seedReviews } from './013-reviews.seeder';
import { seedNotifications } from './014-notifications.seeder';
import { seedImages } from './015-images.seeder';
import { seedImageRelations } from './016-image-relations.seeder';

async function runSeeders(dataSource: DataSource) {
  console.log('🌱 Starting seeding process...');

  await seedUsers(dataSource);
  await seedAuthors(dataSource);
  await seedCategories(dataSource);
  await seedPublishers(dataSource);
  await seedBooks(dataSource);
  await seedCopies(dataSource);
  await seedBorrowRecords(dataSource);
  await seedBorrowDetails(dataSource);
  await seedReturnRecords(dataSource);
  await seedFines(dataSource);
  await seedPayments(dataSource);
  await seedReservations(dataSource);
  await seedReviews(dataSource);
  await seedNotifications(dataSource);
  await seedImages(dataSource);
  await seedImageRelations(dataSource);

  console.log('✅ All seeders completed successfully!');
}

AppDataSource.initialize()
  .then(async (dataSource) => {
    await runSeeders(dataSource);
    await dataSource.destroy();
  })
  .catch((err) => {
    console.error('❌ Seeder error:', err);
  });
