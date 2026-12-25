import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Definition } from '../../definitions/entities/definition.entity';

@Entity('customers')
@Index('idx_customers_email', ['email'])
@Index('idx_customers_phone', ['phone'])
@Index('idx_customers_userId', ['userId'])
@Index('idx_customers_wpCustomerId', ['wpCustomerId'])
@Index('idx_customers_wpUserId', ['wpUserId'])
@Index('idx_customers_createdAt', ['createdAt'])
@Index('idx_customers_memberCode', ['memberCode'])
@Index('idx_customers_isMember', ['isMember'])
@Index('idx_customers_customerTypeId', ['customerTypeId'])
@Index('idx_customers_activityTypeId', ['activityTypeId'])
@Index('idx_customers_industryId', ['industryId'])
@Index('idx_customers_purchasePowerId', ['purchasePowerId'])
@Index('idx_customers_referralSourceId', ['referralSourceId'])
@Index('uq_customers_user_wp_customer', ['userId', 'wpCustomerId'], {
  unique: true,
})
@Index('idx_customers_user_updated', ['userId', 'sourceUpdatedAt'])
@Index('idx_customers_user_seen', ['userId', 'lastSeenAt'])
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', nullable: true })
  wpCustomerId: number | null;

  @Column({ type: 'int', nullable: true })
  wpUserId: number | null;

  @Column({ type: 'varchar', length: 100, default: '' })
  firstName: string;

  @Column({ type: 'varchar', length: 100, default: '' })
  lastName: string;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  email: string | null;

  @Column({ type: 'varchar', nullable: true, length: 11 })
  phone: string | null;

  @Column({ type: 'date', nullable: true })
  dateOfBirth: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  province: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  city: string | null;

  @Column({ type: 'text', nullable: true })
  address: string | null;

  @Column({ type: 'varchar', nullable: true, length: 10 })
  postalCode: string | null;

  @Column({ type: 'uuid', nullable: true })
  customerTypeId: string | null;

  /**
   * Legacy customer field kept for backward compatibility.
   * CRM task/follow-up activity types are managed independently.
   */
  @Column({ type: 'uuid', nullable: true })
  activityTypeId: string | null;

  @Column({ type: 'uuid', nullable: true })
  industryId: string | null;

  @Column({ type: 'uuid', nullable: true })
  purchasePowerId: string | null;

  @Column({ type: 'uuid', nullable: true })
  referralSourceId: string | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customerTypeId' })
  customerTypeDefinition: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'activityTypeId' })
  activityTypeDefinition: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'industryId' })
  industryDefinition: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'purchasePowerId' })
  purchasePowerDefinition: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'referralSourceId' })
  referralSourceDefinition: Definition | null;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalSpent: number;

  @Column({ type: 'int', default: 0 })
  orderCount: number;

  @Column({ type: 'timestamp', nullable: true })
  lastOrderAt: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  firstOrderAt: Date | null;

  @Column({ type: 'int', default: 0 })
  loyaltyPoints: number;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  loyaltyTier: string | null;

  @Column({ type: 'boolean', default: false })
  isMember: boolean;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  memberCode: string | null;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  loyaltyLevel: string | null;

  @Column({ type: 'int', default: 0 })
  totalPoints: number;

  @Column({ type: 'int', default: 0 })
  usablePoints: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  creditLimit: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  creditReserved: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  creditUsed: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  walletBalance: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  walletDeposit: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  walletWithdraw: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  loyaltyCashbackBalance: number;

  @Column({ type: 'timestamp', nullable: true })
  joinedAt: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  loyaltyLastOrderAt: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  storageType: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any> | null;

  /**
   * کارشناس فروش مسئول مشتری.
   *
   * در پنل کارشناس فروش، مشتری جدید به کاربر لاگین‌شده تخصیص داده می‌شود.
   * در پنل مدیریت، این مقدار قابل تغییر یا خالی‌کردن است.
   *
   * SET NULL مهم است: حذف کارمند فروش نباید مشتری کارخانه را حذف کند.
   */
  @ManyToOne(() => User, (user) => user.customers, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'userId' })
  user: User | null;

  @Column({ type: 'uuid', nullable: true })
  userId: string | null;

  @Column({ type: 'timestamp with time zone', nullable: true })
  sourceUpdatedAt: Date | null;

  @Column({ type: 'timestamp with time zone', nullable: true })
  lastSeenAt: Date | null;

  @Column({ type: 'timestamp with time zone', nullable: true })
  sourceDeletedAt: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
