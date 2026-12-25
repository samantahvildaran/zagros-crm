import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('announcement_attachments')
@Index('idx_announcement_attachment_parent', ['announcementId'])
export class AnnouncementAttachment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) announcementId: string;
  @Column({ length: 255 }) originalName: string;
  @Column({ length: 255 }) storageName: string;
  @Column({ length: 100 }) mimeType: string;
  @Column({ type: 'integer' }) size: number;
  @CreateDateColumn() createdAt: Date;
}
