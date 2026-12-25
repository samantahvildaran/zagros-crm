import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('intent_executions')
@Index(['userId', 'ruleId', 'createdAt'])
export class IntentExecution {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column('uuid') ruleId: string;
  @Column('uuid', { nullable: true }) customerId: string | null;
  @Column({ length: 40 }) signal: string;
  @Column({ length: 20, default: 'eligible' }) status:
    'eligible' | 'executed' | 'skipped';
  @Column({ type: 'jsonb', default: {} }) snapshot: Record<string, any>;
  @CreateDateColumn() createdAt: Date;
}
