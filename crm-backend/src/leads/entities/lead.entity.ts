import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Customer } from '../../customers/entities/customer.entity';
import { Definition } from '../../definitions/entities/definition.entity';
import { User } from '../../users/entities/user.entity';

@Entity('leads')
@Index('idx_leads_assigned_user', ['assignedUserId'])
@Index('idx_leads_status', ['statusDefinitionId'])
@Index('idx_leads_stage', ['salesStageDefinitionId'])
@Index('idx_leads_follow_up', ['nextFollowUpAt'])
@Index('idx_leads_created_at', ['createdAt'])
export class Lead {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 200 }) title: string;
  @Column({ length: 100, default: '' }) firstName: string;
  @Column({ length: 100, default: '' }) lastName: string;
  @Column({ length: 20 }) phone: string;
  @Column({ type: 'varchar', length: 150, nullable: true }) email:
    string | null;
  @Column({ type: 'uuid', nullable: true }) customerId: string | null;
  @Column({ type: 'uuid', nullable: true }) sourceDefinitionId: string | null;
  @Column({ type: 'uuid', nullable: true }) statusDefinitionId: string | null;
  @Column({ type: 'uuid', nullable: true }) salesStageDefinitionId:
    string | null;
  @Column({ type: 'uuid', nullable: true }) industryDefinitionId: string | null;
  @Column({ type: 'uuid', nullable: true }) assignedUserId: string | null;
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  estimatedValue: number | null;
  @Column({ type: 'timestamp', nullable: true }) nextFollowUpAt: Date | null;
  @Column({ type: 'text', nullable: true }) notes: string | null;
  @Column({ default: true }) isActive: boolean;
  @Column({ type: 'uuid', nullable: true }) createdByUserId: string | null;
  @ManyToOne(() => Customer, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer | null;
  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'sourceDefinitionId' })
  source: Definition | null;
  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'statusDefinitionId' })
  status: Definition | null;
  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'salesStageDefinitionId' })
  salesStage: Definition | null;
  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'industryDefinitionId' })
  industry: Definition | null;
  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assignedUserId' })
  assignedUser: User | null;
  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdByUserId' })
  createdByUser: User | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
