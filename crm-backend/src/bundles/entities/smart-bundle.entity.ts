import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('smart_bundles')
@Index(['userId', 'status'])
export class SmartBundle {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column('int') sourceProductId: number;
  @Column({ length: 255 }) sourceProductName: string;
  @Column({ type: 'jsonb', default: [] }) bundledProducts: Array<{
    id: number;
    name: string;
  }>;
  @Column({ length: 20, default: 'active' }) status: 'active' | 'paused';
  @Column({ type: 'integer', default: 0 }) impressions: number;
  @Column({ type: 'integer', default: 0 }) addAllCount: number;
  @Column({ type: 'numeric', precision: 5, scale: 2, default: 0 })
  discountPercent: number;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
