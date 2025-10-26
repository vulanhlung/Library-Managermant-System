import { DataSource } from 'typeorm';
import { ImageRelation } from '@/modules/imageRelations/entities/ImageRelation';

export async function seedImageRelations(dataSource: DataSource) {
  const repository = dataSource.getRepository(ImageRelation);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ ImageRelations already seeded');

  const relations = [
    repository.create({ image: {id: 1}, relatedType: 'book', relatedId: 1 }),
    repository.create({ image: {id: 2}, relatedType: 'book', relatedId: 2 }),
  ];
  await repository.save(relations);
  console.log('✅ Seeded image_relations');
}
