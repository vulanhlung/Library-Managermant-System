import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Author } from '../../authors/entities/Author';
import { Category } from '../../categories/entities/Category';
import { Publisher } from '@/modules/publishers/entities/Publisher';
import { Reservation } from '../../reservations/entities/Reservation';
import { Copy } from '@/modules/copies/entities/Copy';
import { Review } from '../../reviews/entities/Review';
import { BookStatus } from '../enums/book-status.enum';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @ManyToOne(() => Author, (a) => a.books, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'author_id' })
  author?: Author | null;

  @ManyToOne(() => Category, (c) => c.books, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'category_id' })
  category?: Category | null;

  @ManyToOne(() => Publisher, (p) => p.books, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'publisher_id' })
  publisher?: Publisher | null;

  @Column({ name: 'published_year', type: 'year', nullable: true })
  publishedYear?: number;

  @Column({ name: 'total_copies', default: 0 })
  totalCopies!: number;

  @Column({ name: 'available_copies', default: 0 })
  availableCopies!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @Column({
    type: 'enum',
    enum: BookStatus,
    default: BookStatus.AVAILABLE,
  })
  status!: BookStatus;

  @OneToMany(() => Copy, (c) => c.book, { cascade: true })
  copies!: Copy[];

  @OneToMany(() => Reservation, (r) => r.book)
  reservations!: Reservation[];

  @OneToMany(() => Review, (r) => r.book)
  reviews!: Review[];
}
