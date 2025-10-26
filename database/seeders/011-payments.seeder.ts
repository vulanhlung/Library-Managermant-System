import { DataSource } from 'typeorm';
import { Payment } from '../../src/modules/payments/entities/Payment';
import { User } from '../../src/modules/users/entities/User';
import { Fine } from '../../src/modules/fines/entities/Fine';

export async function seedPayments(dataSource: DataSource) {
  const repository = dataSource.getRepository(Payment);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Payments already seeded');

  const userRepo = dataSource.getRepository(User);
  const fineRepo = dataSource.getRepository(Fine);

  const user = await userRepo.findOne({ where: { id: 2 } });
  const fine = await fineRepo.findOne({ where: { id: 1 } });

  if (!user || !fine)
    return console.log('⚠️ Missing base data (user/fine) for payments seeder');

  const payments = [
    repository.create({
      user,
      fine,
      amount: fine.amount ?? 50000,
      paymentMethod: 'cash',
      status: 'completed',
      note: 'Paid directly at library',
    }),
  ];

  await repository.save(payments);
  console.log('✅ Seeded payments');
}
