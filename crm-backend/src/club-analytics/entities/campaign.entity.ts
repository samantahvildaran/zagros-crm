import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export type CampaignStatus = 'draft' | 'active' | 'paused' | 'ended';
export type CampaignType = 'festival' | 'birthday' | 'promotion' | 'custom';

@Entity('campaigns')
@Index('idx_campaigns_user_dates', ['userId', 'startAt', 'endAt'])
@Index('idx_campaigns_user_status', ['userId', 'status'])
export class Campaign {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'varchar', length: 250 })
  title: string;

  @Column({ type: 'varchar', length: 50, default: 'festival' })
  type: CampaignType;

  @Column({ type: 'varchar', length: 30, default: 'draft' })
  status: CampaignStatus;

  @Column({ type: 'timestamp' })
  startAt: Date;

  @Column({ type: 'timestamp' })
  endAt: Date;

  @Column({ type: 'uuid', nullable: true })
  occasionId: string | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'jsonb', default: {} })
  stats: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any> | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
