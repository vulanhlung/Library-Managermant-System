import { DataSource } from 'typeorm';
import { Category } from '../../src/modules/categories/entities/Category';

export async function seedCategories(dataSource: DataSource) {
  const repository = dataSource.getRepository(Category);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Categories already seeded');

  const categories = [
    repository.create({ name: 'Fiction', description: 'Tiểu thuyết' }),
    repository.create({ name: 'Science', description: 'Khoa học' }),
    repository.create({ name: 'Technology', description: 'Công nghệ' }),
    repository.create({ name: 'Philosophy', description: 'Triết học' }),
  ];
  await repository.save(categories);
  console.log('✅ Seeded categories');
}
