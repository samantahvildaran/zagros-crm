import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('user_notes')
@Index('idx_user_notes_owner_active', ['ownerId', 'deletedAt', 'archivedAt'])
export class UserNote {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) ownerId: string;
  @Column({ length: 200 }) title: string;
  @Column({ type: 'text', default: '' }) body: string;
  @Column({ length: 32, default: 'amber' }) color: string;
  @Column({ type: 'jsonb', default: () => "'[]'" }) tags: string[];
  @Column({ type: 'jsonb', default: () => "'[]'" }) checklist: Array<{
    id: string;
    text: string;
    isDone: boolean;
    sortOrder: number;
  }>;
  @Column({ type: 'varchar', length: 500, nullable: true }) imagePath:
    string | null;
  @Column({ type: 'timestamp', nullable: true }) archivedAt: Date | null;
  @Column({ type: 'timestamp', nullable: true }) deletedAt: Date | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
