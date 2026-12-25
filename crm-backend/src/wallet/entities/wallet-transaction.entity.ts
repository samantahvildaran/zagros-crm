import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  BeforeInsert,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum TransactionType {
  CHARGE = 'charge',
  WITHDRAW = 'withdraw',
  PURCHASE = 'purchase',
  REFUND = 'refund',
}

function generateTransactionId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `TXN-${ts}-${rand}`;
}

function generateTrackingCode(): string {
  const num = Math.floor(10000000000 + Math.random() * 90000000000);
  return num.toString();
}

@Entity('wallet_transactions')
@Index(['userId'])
@Index(['createdAt'])
export class WalletTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  balanceAfter: number;

  @Column({ nullable: true, type: 'varchar', length: 64 })
  transactionId: string;

  @Column({ nullable: true, type: 'varchar', length: 32 })
  trackingCode: string;

  @Column({ nullable: true, type: 'varchar', length: 64 })
  bank: string;

  @BeforeInsert()
  generateCodes() {
    if (!this.transactionId) this.transactionId = generateTransactionId();
    if (!this.trackingCode) this.trackingCode = generateTrackingCode();
  }

  @CreateDateColumn()
  createdAt: Date;
}
