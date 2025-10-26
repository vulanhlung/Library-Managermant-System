import { DataSource } from 'typeorm';
import { Copy } from '@/modules/copies/entities/Copy';

export async function seedCopies(dataSource: DataSource) {
  const repository = dataSource.getRepository(Copy);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Copies already seeded');

  const copies = [
  repository.create({ book: { id: 1 }, status: 'available' }),
  repository.create({ book: { id: 1 }, status: 'borrowed' }),
  repository.create({ book: { id: 2 }, status: 'available' }),
];

  await repository.save(copies);
  console.log('✅ Seeded copies');
}
