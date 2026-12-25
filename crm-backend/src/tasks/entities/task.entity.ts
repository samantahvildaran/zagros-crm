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
import { Lead } from '../../leads/entities/lead.entity';
import { User } from '../../users/entities/user.entity';
import { CrmCampaign } from '../../campaigns/entities/crm-campaign.entity';
@Entity('crm_tasks')
@Index('idx_tasks_assigned_user', ['assignedUserId'])
@Index('idx_tasks_start_at', ['startAt'])
@Index('idx_tasks_status', ['activityStatusDefinitionId'])
@Index('idx_tasks_customer', ['customerId'])
@Index('idx_tasks_lead', ['leadId'])
@Index('idx_tasks_campaign', ['campaignId'])
export class CrmTask {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 200 }) title: string;
  @Column({ type: 'text', nullable: true }) description: string | null;
  @Column({ type: 'timestamp' }) startAt: Date;
  @Column({ type: 'timestamp', nullable: true }) endAt: Date | null;
  @Column({ default: false }) allDay: boolean;
  @Column({ type: 'uuid', nullable: true }) activityStatusDefinitionId:
    string | null;
  @Column({ type: 'uuid' }) assignedUserId: string;
  @Column({ type: 'uuid' }) createdByUserId: string;
  @Column({ type: 'uuid', nullable: true }) customerId: string | null;
  @Column({ type: 'uuid', nullable: true }) leadId: string | null;
  @Column({ type: 'uuid', nullable: true }) campaignId: string | null;
  @Column({ type: 'varchar', length: 20, nullable: true }) priority:
    string | null;
  @Column({ type: 'timestamp', nullable: true }) completedAt: Date | null;
  @Column({ type: 'timestamp', nullable: true }) deletedAt: Date | null;
  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'activityStatusDefinitionId' })
  activityStatus: Definition | null;
  @ManyToOne(() => User, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'assignedUserId' })
  assignedUser: User;
  @ManyToOne(() => User, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'createdByUserId' })
  createdByUser: User;
  @ManyToOne(() => Customer, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer | null;
  @ManyToOne(() => Lead, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'leadId' })
  lead: Lead | null;
  @ManyToOne(() => CrmCampaign, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'campaignId' })
  campaign: CrmCampaign | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
