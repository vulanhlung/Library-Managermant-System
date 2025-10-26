import { DataSource } from 'typeorm';
import { Book } from '../../src/modules/books/entities/Book';

export async function seedBooks(dataSource: DataSource) {
  const repository = dataSource.getRepository(Book);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Books already seeded');

  const books = [
    repository.create({
      title: "Harry Potter and the Philosopher's Stone",
      author: { id: 1 },
      category: { id: 1 },
      publisher: { id: 1 },
      publishedYear: 1997,
      totalCopies: 10,
      availableCopies: 8,
      status: 'available',
    }),
    repository.create({
      title: '1984',
      author: { id: 2 },
      category: { id: 1 },
      publisher: { id: 2 },
      publishedYear: 1949,
      totalCopies: 5,
      availableCopies: 4,
      status: 'available',
    }),
  ];

  await repository.save(books);
  console.log('✅ Seeded books');
}
