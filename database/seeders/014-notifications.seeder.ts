import { DataSource } from 'typeorm';
import { Notification } from '../../src/modules/notifications/entities/Notification';

export async function seedNotifications(dataSource: DataSource) {
  const repository = dataSource.getRepository(Notification);
  const count = await repository.count();
  if (count > 0) return console.log('↩️ Notifications already seeded');

  const noti = [
    repository.create({
      user: { id: 2 }, 
      title: 'Book Due Reminder',
      message: 'Your borrowed book is due tomorrow!',
      type: 'reminder',
    }),
  ];
  await repository.save(noti);
  console.log('✅ Seeded notifications');
}
