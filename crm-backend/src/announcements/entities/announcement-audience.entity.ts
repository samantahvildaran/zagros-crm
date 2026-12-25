import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
@Entity('announcement_audiences')
@Unique(['announcementId', 'userId'])
@Index('idx_announcement_audience_user', ['userId'])
export class AnnouncementAudience {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) announcementId: string;
  @Column({ type: 'uuid' }) userId: string;
  @CreateDateColumn() createdAt: Date;
}
