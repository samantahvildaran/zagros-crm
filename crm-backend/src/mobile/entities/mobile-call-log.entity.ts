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
import { Customer } from '../../customers/entities/customer.entity';
import { User } from '../../users/entities/user.entity';

export enum CallDirection {
  INCOMING = 'incoming',
  OUTGOING = 'outgoing',
}

export enum CallStatus {
  ANSWERED = 'answered',
  MISSED = 'missed',
  REJECTED = 'rejected',
  BUSY = 'busy',
  FAILED = 'failed',
  CANCELED = 'canceled',
}

@Entity('mobile_call_logs')
@Index('idx_mobile_call_logs_user_started', ['userId', 'startedAt'])
@Index('idx_mobile_call_logs_customer', ['customerId'])
@Index('uq_mobile_call_logs_user_device_call', ['userId', 'deviceCallId'], {
  unique: true,
  where: '"deviceCallId" IS NOT NULL',
})
export class MobileCallLog {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column({ type: 'uuid' }) userId: string;
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'uuid', nullable: true }) customerId: string | null;
  @ManyToOne(() => Customer, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer | null;

  @Column({ type: 'varchar', length: 20 }) phoneNumber: string;
  @Column({ type: 'enum', enum: CallDirection }) direction: CallDirection;
  @Column({ type: 'enum', enum: CallStatus }) status: CallStatus;
  @Column({ type: 'timestamp with time zone' }) startedAt: Date;
  @Column({ type: 'timestamp with time zone', nullable: true })
  endedAt: Date | null;
  @Column({ type: 'int', default: 0 }) durationSeconds: number;
  @Column({ type: 'varchar', length: 120, nullable: true }) deviceCallId:
    string | null;
  @Column({ type: 'smallint', nullable: true }) simSlot: number | null;
  @Column({ type: 'varchar', length: 120, nullable: true }) phoneAccountId:
    string | null;
  @Column({ type: 'text', nullable: true }) note: string | null;
  @Column({ type: 'varchar', length: 30, default: 'android' }) source: string;
  @Column({ type: 'jsonb', nullable: true }) metadata: Record<
    string,
    unknown
  > | null;
  @CreateDateColumn({ type: 'timestamp with time zone' }) createdAt: Date;
  @UpdateDateColumn({ type: 'timestamp with time zone' }) updatedAt: Date;
}
