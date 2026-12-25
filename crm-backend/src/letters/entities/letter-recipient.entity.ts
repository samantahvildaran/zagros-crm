import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
@Entity('letter_recipients')
@Unique(['letterId', 'userId'])
@Index('idx_letter_recipient_user', ['userId', 'readAt', 'archivedAt'])
export class LetterRecipientRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) letterId: string;
  @Column({ type: 'uuid' }) userId: string;
  @Column({ type: 'timestamp', nullable: true }) readAt: Date | null;
  @Column({ type: 'timestamp', nullable: true }) archivedAt: Date | null;
  @CreateDateColumn() createdAt: Date;
}
