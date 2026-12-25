import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import {
  DEFAULT_SMS_TEMPLATES,
  SmsProviderType,
} from '../providers/sms-provider.types';
import type { SmsTemplatesConfig } from '../providers/sms-provider.types';

export enum SmsConnectionStatus {
  NOT_TESTED = 'not_tested',
  CONNECTED = 'connected',
  FAILED = 'failed',
}

@Entity('sms_settings')
@Index('uq_sms_settings_singleton_key', ['singletonKey'], { unique: true })
export class SmsSetting {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 30, default: 'default' })
  singletonKey: string;

  @Column({ type: 'boolean', default: false })
  enabled: boolean;

  @Column({
    type: 'varchar',
    length: 30,
    default: SmsProviderType.IRAN_PAYAMAK,
  })
  provider: SmsProviderType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  baseUrl: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  username: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  senderLine: string | null;

  @Column({ type: 'text', nullable: true })
  @Exclude()
  encryptedApiKey: string | null;

  @Column({
    type: 'jsonb',
    default: () => `'${JSON.stringify(DEFAULT_SMS_TEMPLATES)}'::jsonb`,
  })
  templates: SmsTemplatesConfig;

  @Column({ type: 'varchar', length: 20, nullable: true })
  salesManagerMobile: string | null;

  @Column({ type: 'varchar', length: 5, default: '20:00' })
  dailyReportTime: string;

  @Column({ type: 'varchar', length: 60, default: 'Asia/Tehran' })
  timezone: string;

  @Column({
    type: 'varchar',
    length: 30,
    default: SmsConnectionStatus.NOT_TESTED,
  })
  lastConnectionStatus: SmsConnectionStatus;

  @Column({ type: 'timestamp with time zone', nullable: true })
  lastConnectedAt: Date | null;

  @Column({ type: 'text', nullable: true })
  lastError: string | null;

  @CreateDateColumn({ type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp with time zone' })
  updatedAt: Date;
}
