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
import { Definition } from '../../definitions/entities/definition.entity';
import { User } from '../../users/entities/user.entity';
@Entity('crm_campaigns')
@Index('idx_crm_campaigns_status', ['campaignStatusDefinitionId'])
@Index('idx_crm_campaigns_start', ['startAt'])
@Index('idx_crm_campaigns_end', ['endAt'])
export class CrmCampaign {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ length: 200 }) title: string;
  @Column({ type: 'text', nullable: true }) description: string | null;
  @Column({ type: 'uuid' }) campaignTypeDefinitionId: string;
  @Column({ type: 'uuid' }) campaignStatusDefinitionId: string;
  @Column({ type: 'uuid' }) targetAudienceDefinitionId: string;
  @Column({ type: 'timestamp' }) startAt: Date;
  @Column({ type: 'timestamp' }) endAt: Date;
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true }) budget:
    number | null;
  @Column({ type: 'uuid', nullable: true }) assignedUserId: string | null;
  @Column({ type: 'uuid', nullable: true }) createdByUserId: string | null;
  @Column({ type: 'text', nullable: true }) notes: string | null;
  @ManyToOne(() => Definition, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'campaignTypeDefinitionId' })
  campaignType: Definition;
  @ManyToOne(() => Definition, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'campaignStatusDefinitionId' })
  campaignStatus: Definition;
  @ManyToOne(() => Definition, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'targetAudienceDefinitionId' })
  targetAudience: Definition;
  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assignedUserId' })
  assignedUser: User | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
