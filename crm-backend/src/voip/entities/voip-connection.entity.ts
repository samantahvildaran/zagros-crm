import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { User } from '../../users/entities/user.entity';

export enum VoipConnectionType {
  LOCAL_ASTERISK = 'local_asterisk',
  PISHGAMAN_VIRTUAL = 'pishgaman_virtual',
}

export enum VoipConnectionStatus {
  NOT_TESTED = 'not_tested',
  CONNECTED = 'connected',
  FAILED = 'failed',
}

export enum VoipChannelTechnology {
  PJSIP = 'PJSIP',
  SIP = 'SIP',
}

@Entity('voip_connections')
@Index(['userId'])
@Index(['adminManaged'])
@Unique(['userId', 'name'])
export class VoipConnection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * Legacy owner.
   * Admin-managed VOIP is organization-wide and therefore has userId = null.
   */
  @Column({ type: 'uuid', nullable: true })
  userId: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User | null;

  @Column({ type: 'boolean', default: false })
  adminManaged: boolean;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({
    type: 'varchar',
    length: 40,
    default: VoipConnectionType.LOCAL_ASTERISK,
  })
  type: VoipConnectionType;

  @Column({ default: true })
  enabled: boolean;

  @Column({ type: 'varchar', length: 255 })
  host: string;

  @Column({ type: 'integer', nullable: true })
  port: number | null;

  @Column({ type: 'varchar', length: 255 })
  username: string;

  @Column({ type: 'text' })
  @Exclude()
  encryptedSecret: string;

  @Column({ type: 'integer', default: 5000 })
  timeoutMs: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: VoipChannelTechnology.PJSIP,
  })
  channelTechnology: VoipChannelTechnology;

  @Column({ type: 'varchar', length: 100, default: 'from-internal' })
  dialContext: string;

  @Column({ default: true })
  incomingEnabled: boolean;

  @Column({ default: true })
  outgoingEnabled: boolean;

  @Column({ default: true })
  popupEnabled: boolean;

  @Column({ default: true })
  callHistoryEnabled: boolean;

  @Column({ default: true })
  autoLookupCustomer: boolean;

  @Column({ default: true })
  allowCreateUnknownCustomer: boolean;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  extensions: string[];

  @Column({
    type: 'varchar',
    length: 30,
    default: VoipConnectionStatus.NOT_TESTED,
  })
  lastConnectionStatus: VoipConnectionStatus;

  @Column({ type: 'timestamp', nullable: true })
  lastConnectedAt: Date | null;

  @Column({ type: 'text', nullable: true })
  lastError: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
