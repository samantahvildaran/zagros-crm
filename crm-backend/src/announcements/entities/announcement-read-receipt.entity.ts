import {
  CreateDateColumn,
  Column,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
@Entity('announcement_read_receipts')
@Unique(['announcementId', 'userId'])
export class AnnouncementReadReceipt {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) announcementId: string;
  @Column({ type: 'uuid' }) userId: string;
  @CreateDateColumn() readAt: Date;
}
