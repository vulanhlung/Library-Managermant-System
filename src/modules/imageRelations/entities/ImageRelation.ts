// src/modules/imageRelations/entities/ImageRelation.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Image } from '../../images/entities/Image';

@Entity('image_relations')
export class ImageRelation {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Image, (i) => i.relations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'image_id' })
  image!: Image;

  @Column({
    name: 'related_type',
    type: 'enum',
    enum: ['book', 'user', 'author', 'category', 'other'],
  })
  relatedType!: 'book' | 'user' | 'author' | 'category' | 'other';

  @Column({ name: 'related_id' })
  relatedId!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
