import { DataSource } from 'typeorm';
import { Reservation } from '../../src/modules/reservations/entities/Reservation';
import { User } from '../../src/modules/users/entities/User';
import { Book } from '../../src/modules/books/entities/Book';

export async function seedReservations(dataSource: DataSource) {
  const repository = dataSource.getRepository(Reservation);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Reservations already seeded');

  const userRepo = dataSource.getRepository(User);
  const bookRepo = dataSource.getRepository(Book);

  const user1 = await userRepo.findOne({ where: { id: 2 } }); // member
  const book1 = await bookRepo.findOne({ where: { id: 1 } });
  const book2 = await bookRepo.findOne({ where: { id: 2 } });

  if (!user1 || !book1 || !book2)
    return console.log('⚠️ Missing base data (user/book) for reservations seeder');

  const reservations = [
    repository.create({
      user: user1,
      book: book1,
      reserveDate: new Date(),
      expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // +3 days
      status: 'approved',
      note: 'First reservation sample',
    }),
    repository.create({
      user: user1,
      book: book2,
      reserveDate: new Date(),
      expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // +5 days
      status: 'pending',
    }),
  ];

  await repository.save(reservations);
  console.log('✅ Seeded reservations');
}
