import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('intent_rules')
@Index(['userId', 'status'])
export class IntentRule {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column({ length: 180 }) name: string;
  @Column({ length: 20, default: 'active' }) status: 'active' | 'paused';
  @Column({ type: 'jsonb', default: {} }) signals: Record<string, boolean>;
  @Column({ type: 'jsonb', default: {} }) configuration: Record<string, any>;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
