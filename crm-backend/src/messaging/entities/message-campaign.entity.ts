import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type MessageCampaignStatus =
  'draft' | 'scheduled' | 'queued' | 'sending' | 'completed' | 'failed';

@Entity('message_campaigns')
@Index(['userId', 'status'])
@Index(['userId', 'idempotencyKey'], { unique: true })
export class MessageCampaign {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column({ length: 180 }) title: string;
  @Column({ type: 'text' }) body: string;
  @Column({ length: 20, default: 'draft' }) status: MessageCampaignStatus;
  @Column({ type: 'jsonb', default: {} }) audienceFilter: Record<string, any>;
  @Column({ type: 'timestamp', nullable: true }) scheduledAt: Date | null;
  @Column({ type: 'int', default: 0 }) recipientCount: number;
  @Column({ type: 'numeric', precision: 18, scale: 2, default: 0 })
  costPreview: number;
  @Column({ length: 80 }) idempotencyKey: string;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
