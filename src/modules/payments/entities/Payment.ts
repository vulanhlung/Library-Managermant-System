import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/User';
import { Fine } from '../../fines/entities/Fine';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (u) => u.payments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @OneToOne(() => Fine, (f) => f.payment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fine_id' })
  fine!: Fine;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount!: number;

  @Column({
    type: 'enum',
    enum: ['cash', 'bank_transfer'],
    default: 'cash',
    name: 'payment_method',
  })
  paymentMethod!: string;

  @Column({ name: 'payment_date', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  paymentDate!: Date;

  @Column({
    type: 'enum',
    enum: ['completed', 'failed', 'refunded'],
    default: 'completed',
  })
  status!: string;

  @Column({ nullable: true })
  note?: string;
}
