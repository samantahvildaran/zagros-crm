import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('letter_referrals')
@Index('idx_letter_referral_parent', ['letterId'])
export class LetterReferralRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) letterId: string;
  @Column({ type: 'uuid' }) fromUserId: string;
  @Column({ type: 'jsonb', default: () => "'[]'" }) toUserIds: string[];
  @Column({ type: 'text', default: '' }) note: string;
  @CreateDateColumn() createdAt: Date;
}
