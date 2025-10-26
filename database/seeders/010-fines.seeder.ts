import { DataSource } from 'typeorm';
import { Fine } from '../../src/modules/fines/entities/Fine';

export async function seedFines(dataSource: DataSource) {
  const repository = dataSource.getRepository(Fine);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Fines already seeded');

  const fines = [
    repository.create({
      borrow: { id: 1 },
      amount: 15000,
      reason: 'Late return',
      status: 'unpaid',
    }),
  ];
  await repository.save(fines);
  console.log('✅ Seeded fines');
}
