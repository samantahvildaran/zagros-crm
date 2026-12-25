import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Plan } from '../../plans/entities/plan.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { SalesTeam } from './sales-team.entity';

export enum PersonType {
  REAL = 'real',
  LEGAL = 'legal',
}

export enum BillingCycle {
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BANNED = 'banned',
}

export type DashboardWidgetSpan =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type DashboardLayoutItem = {
  id: string;
  span: DashboardWidgetSpan;
};

@Entity('users')
@Index(['username'])
@Index(['mobile'])
@Index(['email'])
@Index(['status'])
@Index(['teamId'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  referredByUserId?: string | null;

  // ========== فیلدهای ثبت‌نام (مرحله ۱ و ۲) ==========

  @Column({ length: 50 })
  firstName: string;

  @Column({ length: 50 })
  familyName: string;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  jobTitle: string | null;

  // ========== تیم فروش ==========

  @Column({ type: 'integer', nullable: true })
  teamId: number | null;

  @ManyToOne(() => SalesTeam, {
    eager: true,
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'teamId' })
  team: SalesTeam | null;

  /**
   * عضویت واقعی کاربر در تیم‌های فروش.
   * teamId/team فعلاً به‌عنوان «تیم اصلی» برای سازگاری با کدهای قدیمی حفظ شده‌اند.
   */
  @ManyToMany(() => SalesTeam, (team) => team.members, {
    eager: true,
  })
  salesTeams: SalesTeam[];

  // username اکنون اختیاری و غیر یکتا
  @Column({ nullable: true, unique: false, length: 30 })
  username?: string;

  @Column()
  @Exclude()
  password: string;

  @Column({ unique: true, length: 11 })
  mobile: string;

  @Column({ nullable: true, length: 100, unique: true })
  email?: string;

  @Column({ default: false })
  mobileValidated: boolean;

  // ========== نوع شخص ==========

  @Column({
    type: 'enum',
    enum: PersonType,
    default: PersonType.REAL,
  })
  personType: PersonType;

  // ========== فیلدهای حقوقی (unique) ==========

  @Column({ nullable: true, length: 11, unique: true })
  companyNationalId?: string;

  @Column({ nullable: true, length: 50, unique: true })
  registrationNumber?: string;

  @Column({ nullable: true, length: 20, unique: true })
  companyPhone?: string;

  @Column({ nullable: true, length: 10, unique: true })
  postalCode?: string;

  // ========== فیلدهای حقوقی (غیر unique) ==========

  @Column({ nullable: true, length: 100 })
  companyName?: string;

  @Column({ nullable: true, length: 50 })
  companyProvince?: string;

  @Column({ nullable: true, length: 50 })
  companyCity?: string;

  @Column({ nullable: true, type: 'text' })
  companyAddress?: string;

  // ========== اطلاعات تکمیلی پروفایل ==========

  @Column({ nullable: true, length: 10 })
  nationalCode?: string;

  @Column({ nullable: true, length: 2 })
  birthDay?: string;

  @Column({ nullable: true, length: 2 })
  birthMonth?: string;

  @Column({ nullable: true, length: 4 })
  birthYear?: string;

  @Column({ nullable: true, length: 100 })
  businessName?: string;

  @Column({ nullable: true, length: 50 })
  businessType?: string;

  @Column({ nullable: true, length: 50 })
  businessActivity?: string;

  @Column({ nullable: true, length: 50 })
  province?: string;

  @Column({ nullable: true, length: 50 })
  city?: string;

  @Column({ nullable: true, type: 'text' })
  homeAddress?: string;

  @Column({ default: 'default', length: 20 })
  invoiceContact: string;

  // ========== پلن ==========

  @ManyToOne(() => Plan, { eager: true })
  @JoinColumn({ name: 'planId' })
  plan: Plan;

  @Column()
  planId: number;

  @Column({
    type: 'enum',
    enum: BillingCycle,
    default: BillingCycle.MONTHLY,
  })
  billingCycle: BillingCycle;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  paymentStatus: PaymentStatus;

  @Column({ type: 'timestamp', nullable: true })
  planStartDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  planEndDate?: Date;

  @Column({ type: 'decimal', default: 0 })
  planPrice: number;

  @Column({ nullable: true })
  transactionId?: string;

  // ========== وضعیت ==========

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

  // ========== توکن و امنیت ==========

  @Column({ nullable: true })
  @Exclude()
  refreshToken?: string;

  @Column({ nullable: true })
  @Exclude()
  otpCode?: string;

  @Column({ type: 'timestamp', nullable: true })
  otpExpiresAt?: Date;

  @Column({ type: 'timestamp', nullable: true })
  lastLoginAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Customer, (customer) => customer.user)
  customers: Customer[];

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  walletBalance: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  smsBalance: number;

  // کیف پول جداگانه هوش مصنوعی (به ریال)
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  aiCreditBalance: number;

  @Column({ nullable: true })
  avatar?: string;

  /**
   * چیدمان ویجت‌های داشبورد برای همین کاربر.
   * ترتیب آرایه همان ترتیب نمایش است.
   */
  @Column({ type: 'jsonb', nullable: true })
  dashboardLayout: DashboardLayoutItem[] | null;

  /** مسیرهای مجاز پنل فروش؛ null یعنی دسترسی کامل. */
  @Column({ type: 'jsonb', nullable: true })
  allowedMenus: string[] | null;

  // پلن پایه (demo-10-days) فقط یک‌بار قابل فعال‌سازی است
  @Column({ default: false })
  hasUsedDemoPlan: boolean;

  @Column({ default: 0 })
  siteChangeCount: number;

  @Column({ nullable: true, length: 255 })
  lastConnectedDomain?: string;
}
