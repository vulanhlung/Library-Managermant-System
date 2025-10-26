import { DataSource } from 'typeorm';
import { BorrowDetail } from '@/modules/borrowDetails/entities/BorrowDetail';

export async function seedBorrowDetails(dataSource: DataSource) {
  const repository = dataSource.getRepository(BorrowDetail);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Borrow details already seeded');

  const details = [
    repository.create({
      borrowRecord: { id: 1 },
      copy: { id: 1 },
      quantity: 1,
      status: 'borrowed',
    }),
  ];
  await repository.save(details);
  console.log('✅ Seeded borrow_details');
}
  