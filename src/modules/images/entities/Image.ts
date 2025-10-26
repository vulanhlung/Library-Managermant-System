import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { ImageRelation } from '@/modules/imageRelations/entities/ImageRelation';

@Entity('images')
export class Image {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'public_id' })
  publicId!: string;

  @Column()
  url!: string;

  @Column({ nullable: true })
  format!: string;

  @Column({ name: 'resource_type', nullable: true })
  resourceType!: string;

  @Column({ nullable: true })
  bytes!: number;

  @Column({ nullable: true })
  width!: number;

  @Column({ nullable: true })
  height!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @OneToMany(() => ImageRelation, (ir) => ir.image, { cascade: true })
  relations!: ImageRelation[];
}
