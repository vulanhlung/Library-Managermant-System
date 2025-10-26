import { DataSource } from 'typeorm';
import { Author } from '../../src/modules/authors/entities/Author';

export async function seedAuthors(dataSource: DataSource) {
  const repository = dataSource.getRepository(Author);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Authors already seeded');

  const authors = [
    repository.create({ name: 'J.K. Rowling', biography: 'British author', birthYear: 1965 }),
    repository.create({ name: 'George Orwell', biography: 'English novelist', birthYear: 1903 }),
    repository.create({ name: 'Haruki Murakami', biography: 'Japanese writer', birthYear: 1949 }),
  ];
  await repository.save(authors);
  console.log('✅ Seeded authors');
}
