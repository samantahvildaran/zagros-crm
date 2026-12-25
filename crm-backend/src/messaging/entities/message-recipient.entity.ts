import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('message_recipients')
@Index(['userId', 'campaignId'])
@Index(['userId', 'mobile'])
export class MessageRecipient {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column('uuid') campaignId: string;
  @Column({ type: 'varchar', length: 64, nullable: true }) customerExternalId:
    string | null;
  @Column({ length: 20 }) mobile: string;
  @Column({ length: 20, default: 'pending' }) status:
    'pending' | 'sent' | 'delivered' | 'failed' | 'skipped';
  @Column({ type: 'text', nullable: true }) lastError: string | null;
  @CreateDateColumn() createdAt: Date;
}
