import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export type MessengerPlatform = 'telegram' | 'bale' | 'rubika';

@Entity('messenger_settings')
@Index('uq_messenger_settings_user_platform', ['userId', 'platform'], {
  unique: true,
})
@Index('uq_messenger_settings_webhook_key', ['webhookKey'], {
  unique: true,
})
export class MessengerSetting {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'varchar', length: 20 })
  platform: MessengerPlatform;

  @Column({ type: 'boolean', default: false })
  enabled: boolean;

  @Column({ type: 'varchar', length: 120, nullable: true })
  botUsername: string | null;

  @Column({ type: 'text', nullable: true })
  botTokenEncrypted: string | null;

  @Column({ type: 'varchar', length: 12, nullable: true })
  tokenLast4: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  webhookKey: string | null;

  @Column({ type: 'boolean', nullable: true })
  lastTestOk: boolean | null;

  @Column({ type: 'timestamp with time zone', nullable: true })
  lastTestAt: Date | null;

  @Column({ type: 'text', nullable: true })
  lastError: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
