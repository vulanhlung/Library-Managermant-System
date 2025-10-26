import { DataSource } from 'typeorm';
import { Image } from '../../src/modules/images/entities/Image';

export async function seedImages(dataSource: DataSource) {
  const repository = dataSource.getRepository(Image);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Images already seeded');

  const images = [
    repository.create({
      publicId: 'book1-img', // ✅ đúng theo entity
      url: 'https://cloudinary.com/book1.jpg',
      format: 'jpg',
      bytes: 120000,
    }),
    repository.create({
      publicId: 'book2-img', // ✅
      url: 'https://cloudinary.com/book2.jpg',
      format: 'jpg',
      bytes: 200000,
    }),
  ];

  await repository.save(images);
  console.log('✅ Seeded images');
}
