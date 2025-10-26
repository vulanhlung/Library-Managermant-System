import { Entity, PrimaryGeneratedColumn, Column, OneToMany, UpdateDateColumn } from 'typeorm';
import { Reservation } from '../../reservations/entities/Reservation';
import { BorrowRecord } from '../../borrowRecords/entities/BorrowRecord';
import { Payment } from '../../payments/entities/Payment';
import { Notification } from '@/modules/notifications/entities/Notification';
import { Review } from '../../reviews/entities/Review';
import { ReturnRecord } from '../../returnRecords/entities/ReturnRecord';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string;

  @Column({ unique: true, length: 100 })
  email!: string;

  @Column({ length: 255 })
  password!: string;

  @Column({ length: 20, nullable: true })
  phone?: string;

  @Column({ length: 255, nullable: true })
  address?: string;

  @Column({ type: 'enum', enum: ['admin', 'librarian', 'readers'], default: 'readers' })
  role!: 'admin' | 'librarian' | 'readers';

  @Column({ name: 'created_at', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @OneToMany(() => BorrowRecord, (br) => br.user)
  borrowRecords!: BorrowRecord[];

  @OneToMany(() => BorrowRecord, (br) => br.processedBy)
  processedRecords!: BorrowRecord[];

  @OneToMany(() => Payment, (p) => p.user)
  payments!: Payment[];

  @OneToMany(() => Reservation, (r) => r.user)
  reservations!: Reservation[];

  @OneToMany(() => Review, (r) => r.user)
  reviews!: Review[];

  @OneToMany(() => Notification, (n) => n.user, { cascade: true })
  notifications!: Notification[];

  @OneToMany(() => ReturnRecord, (rr) => rr.processedBy)
  handledReturns!: ReturnRecord[];
}
