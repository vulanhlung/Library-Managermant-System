import { DataSource } from 'typeorm';
import { Publisher } from '@/modules/publishers/entities/Publisher';

export async function seedPublishers(dataSource: DataSource) {
  const repository = dataSource.getRepository(Publisher);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Publishers already seeded');

  const publishers = [
    repository.create({ name: 'NXB Kim Đồng', address: 'Hà Nội', phone: '0241234567' }),
    repository.create({ name: 'Penguin Books', address: 'London', phone: '0207654321' }),
  ];
  await repository.save(publishers);
  console.log('✅ Seeded publishers');
}
