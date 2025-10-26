import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { BorrowRecord } from '../../borrowRecords/entities/BorrowRecord';
import { Payment } from '../../payments/entities/Payment';

@Entity('fines')
export class Fine {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => BorrowRecord, (br) => br.fines, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'borrow_id' })
  borrow!: BorrowRecord;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount!: number;

  @Column({ nullable: true })
  reason?: string;

  @Column({ type: 'enum', enum: ['unpaid', 'pending', 'paid', 'cancelled'], default: 'unpaid' })
  status!: 'unpaid' | 'paid' | 'cancelled' | 'pending';

  @Column({ name: 'created_at', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({
    name: 'updated_at',
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt!: Date;

  @OneToOne(() => Payment, (p) => p.fine)
  payment!: Payment;
}
