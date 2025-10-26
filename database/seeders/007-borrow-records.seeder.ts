import { DataSource } from 'typeorm';
import { BorrowRecord } from '@/modules/borrowRecords/entities/BorrowRecord';

export async function seedBorrowRecords(dataSource: DataSource) {
  const repository = dataSource.getRepository(BorrowRecord);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Borrow records already seeded');

  const records = [
    repository.create({
      user: { id: 2 },
      processedBy: { id: 1 },
      borrowDate: new Date('2025-10-01'),
      dueDate: new Date('2025-10-15'),
      status: 'pending',
    }),
  ];
  await repository.save(records);
  console.log('✅ Seeded borrow_records');
}
