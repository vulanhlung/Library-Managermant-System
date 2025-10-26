import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/User';
import { BorrowDetail } from '../../borrowDetails/entities/BorrowDetail';
import { Fine } from '../../fines/entities/Fine';
import { ReturnRecord } from '@/modules/returnRecords/entities/ReturnRecord';

@Entity('borrow_records')
export class BorrowRecord {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (u) => u.borrowRecords, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne(() => User, (u) => u.processedRecords, { nullable: true })
  @JoinColumn({ name: 'processed_by' })
  processedBy!: User;

  @Column({ name: 'borrow_date', type: 'date' })
  borrowDate!: Date;

  @Column({ name: 'due_date', type: 'date' })
  dueDate!: Date;

  @Column({ name: 'return_date', type: 'date', nullable: true })
  returnDate?: Date;

  @Column({
    type: 'enum',
    enum: ['pending', 'returned', 'late'],
    default: 'pending',
  })
  status!: 'pending' | 'returned' | 'late';

  @Column({
    name: 'fine_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  fineAmount!: number;

  @OneToMany(() => BorrowDetail, (d) => d.borrowRecord)
  details!: BorrowDetail[];

  @OneToMany(() => Fine, (f) => f.borrow)
  fines!: Fine[];

  @OneToMany(() => ReturnRecord, (r) => r.borrowRecord)
  returnRecords!: ReturnRecord[];
}
