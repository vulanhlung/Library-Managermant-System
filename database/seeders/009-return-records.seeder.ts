import { DataSource } from 'typeorm';
import { ReturnRecord } from '@/modules/returnRecords/entities/ReturnRecord';

export async function seedReturnRecords(dataSource: DataSource) {
  const repository = dataSource.getRepository(ReturnRecord);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Return records already seeded');

  const returns = [
    repository.create({
      borrowRecord: {id: 1},
      processedBy: {id: 1},
      processedAt: new Date('2025-10-01'),
      notes: 'Returned in good condition',
    }),
  ];
  await repository.save(returns);
  console.log('✅ Seeded return_records');
}
