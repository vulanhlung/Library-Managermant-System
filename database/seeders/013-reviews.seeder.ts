import { DataSource } from 'typeorm';
import { Review } from '../../src/modules/reviews/entities/Review';

export async function seedReviews(dataSource: DataSource) {
  const repository = dataSource.getRepository(Review);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Reviews already seeded');

  const reviews = [
    repository.create({
      book: { id: 1 },    // ✅ đúng kiểu ManyToOne
      user: { id: 2 },    // ✅ đúng kiểu ManyToOne
      rating: 5,
      comment: 'Great book!',
    }),
    repository.create({
      book: { id: 2 },
      user: { id: 3 },
      rating: 4,
      comment: 'Classic and deep',
    }),
  ];

  await repository.save(reviews);
  console.log('✅ Seeded reviews');
}
