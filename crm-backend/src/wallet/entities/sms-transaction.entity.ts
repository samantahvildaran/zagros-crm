import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum SmsTransactionType {
  CHARGE = 'charge', // افزایش اعتبار
  USAGE = 'usage', // مصرف (ارسال پیامک)
}

@Entity('sms_transactions')
@Index(['userId'])
@Index(['createdAt'])
export class SmsTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number; // تعداد پیامک

  @Column({
    type: 'enum',
    enum: SmsTransactionType,
  })
  type: SmsTransactionType;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  balanceAfter: number;

  @CreateDateColumn()
  createdAt: Date;
}
