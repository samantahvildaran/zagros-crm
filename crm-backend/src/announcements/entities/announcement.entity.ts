import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity('announcements')
@Index('idx_announcements_published', ['publishedAt'])
export class Announcement {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) authorId: string;
  @Column({ type: 'varchar', length: 250 }) title: string;
  @Column({ type: 'text' }) body: string;
  @Column({ type: 'varchar', length: 20, default: 'all' }) audienceType:
    'all' | 'selected';
  @Column({ type: 'jsonb', default: () => "'[]'" }) audienceUserIds: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) readBy: string[];
  @Column({ type: 'timestamp', nullable: true }) publishedAt: Date | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
