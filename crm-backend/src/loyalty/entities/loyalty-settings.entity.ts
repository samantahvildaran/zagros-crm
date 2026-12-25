import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('loyalty_settings')
@Index(['userId'], { unique: true })
export class LoyaltySettings {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  /**
   * قبلا استفاده می‌شد.
   * برای سازگاری نگه می‌داریم.
   */
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  pointValue: number;

  /**
   * امتیاز
   * مثال: 3
   */
  @Column({ type: 'int', default: 1 })
  pointsUnit: number;

  /**
   * قیمت ریال
   * مثال: 5000
   */
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  amountPerUnit: number;

  @Column({ type: 'varchar', length: 10, default: 'IRT' })
  currency: string;

  /**
   * اگر false شود:
   * امتیازهای قبلی باقی می‌ماند و قابل استفاده است،
   * ولی امتیاز جدید داده نمی‌شود.
   */
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: true })
  earningEnabled: boolean;

  @Column({ type: 'boolean', default: true })
  redeemEnabled: boolean;

  /**
   * دوره رتبه‌بندی CLV/برترها به روز.
   * null = مادام‌العمر
   */
  @Column({ type: 'int', nullable: true })
  rankingPeriodDays: number | null;

  /** آستانه ریزش: روز بدون خرید */
  @Column({ type: 'int', default: 90 })
  churnDays: number;

  /**
   * اگر حذف شود، امتیاز کاربران صفر می‌شود
   * و این تاریخ پر می‌شود.
   */
  @Column({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any> | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
