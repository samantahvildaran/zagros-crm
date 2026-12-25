import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('letter_attachments')
@Index('idx_letter_attachment_parent', ['letterId'])
export class LetterAttachmentRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) letterId: string;
  @Column({ length: 255 }) originalName: string;
  @Column({ length: 255 }) storagePath: string;
  @Column({ length: 100 }) mimeType: string;
  @Column({ type: 'integer' }) size: number;
  @CreateDateColumn() createdAt: Date;
}
