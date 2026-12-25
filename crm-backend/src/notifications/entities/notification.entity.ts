import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type NotificationRecipientType = 'user' | 'admin';

@Entity('user_notifications')
@Index('idx_notifications_user_read', ['userId', 'readAt', 'createdAt'])
@Index('idx_notifications_recipient_read', [
  'recipientType',
  'userId',
  'readAt',
  'createdAt',
])
export class UserNotification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 10, default: 'user' })
  recipientType: NotificationRecipientType;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'varchar', length: 40 })
  type: string;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text', default: '' })
  body: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  targetUrl: string | null;

  @Column({ type: 'timestamp', nullable: true })
  readAt: Date | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  idempotencyKey: string | null;

  @Column({ type: 'uuid', nullable: true })
  actorId: string | null;

  @Column({ type: 'jsonb', default: () => "'{}'" })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
