import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum AiCreditTransactionType {
  CHARGE = 'charge',
  USAGE = 'usage',
  ADJUSTMENT = 'adjustment',
  REFUND = 'refund',
}

@Entity('ai_credit_transactions')
@Index(['userId'])
@Index(['createdAt'])
@Index(['referenceId'])
export class AiCreditTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'enum', enum: AiCreditTransactionType })
  type: AiCreditTransactionType;

  /** مبلغ به ریال؛ برای USAGE منفی ذخیره می‌شود. */
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  balanceAfter: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  usdAmount: number;

  @Column({ type: 'int', default: 0 })
  usdRate: number;

  @Column({ type: 'int', default: 0 })
  promptTokens: number;

  @Column({ type: 'int', default: 0 })
  completionTokens: number;

  @Column({ nullable: true, type: 'varchar', length: 64 })
  model?: string;

  @Column({ nullable: true, type: 'varchar', length: 64 })
  referenceId?: string;

  @Column({ nullable: true, type: 'text' })
  description?: string;

  @CreateDateColumn()
  createdAt: Date;
}
