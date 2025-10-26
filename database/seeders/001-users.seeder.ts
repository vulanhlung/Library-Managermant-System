import { DataSource } from 'typeorm';
import { User } from '../../src/modules/users/entities/User';
import bcrypt from 'bcrypt';

export async function seedUsers(dataSource: DataSource) {
  const repository = dataSource.getRepository(User);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Users already seeded');

  const users = [
    repository.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: await bcrypt.hash('123456', 10),
      role: 'admin',
    }),
    repository.create({
      name: 'Nguyen Van A',
      email: 'user1@example.com',
      password: await bcrypt.hash('123456', 10),
      role: 'librarian',
    }),
    repository.create({
      name: 'Tran Thi B',
      email: 'user2@example.com',
      password: await bcrypt.hash('123456', 10),
      role: 'readers',
    }),
  ];
  await repository.save(users);
  console.log('✅ Seeded users');
}
