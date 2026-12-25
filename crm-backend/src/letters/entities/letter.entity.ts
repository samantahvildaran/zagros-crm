import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type LetterAttachment = {
  name: string;
  path: string;
  size: number;
  mimeType: string;
};
export type LetterReferral = {
  fromUserId: string;
  toUserIds: string[];
  note: string;
  createdAt: string;
};

@Entity('letters')
@Index('idx_letters_sender_status', ['senderId', 'status'])
export class Letter {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) senderId: string;
  @Column({ length: 250 }) subject: string;
  @Column({ type: 'text' }) body: string;
  @Column({ type: 'varchar', length: 20, default: 'draft' }) status:
    'draft' | 'sent';
  @Column({ type: 'jsonb', default: () => "'[]'" }) recipientIds: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) readBy: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) archivedBy: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) starredBy: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) deletedBy: string[];
  @Column({ type: 'timestamp', nullable: true }) scheduledAt: Date | null;
  @Column({ type: 'jsonb', default: () => "'[]'" })
  attachments: LetterAttachment[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) referrals: LetterReferral[];
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
