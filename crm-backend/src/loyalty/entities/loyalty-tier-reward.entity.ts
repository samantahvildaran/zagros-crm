import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { LoyaltyTier } from './loyalty-tier.entity';

// کاتالوگ ثابت انواع پاداشی که کاربر می‌تواند برای هر سطح (چک‌باکسی) انتخاب
// کند. در حال حاضر فقط همین سه مورد برای تست تایید شده است.
export enum LoyaltyTierRewardType {
  CASHBACK = 'cashback',
  FREE_SHIPPING = 'free_shipping',
  DISCOUNT = 'discount',
}

@Entity('loyalty_tier_rewards')
@Index(['tierId'])
export class LoyaltyTierReward {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => LoyaltyTier, (tier) => tier.rewards, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'tierId' })
  tier: LoyaltyTier;

  @Column({ type: 'uuid' })
  tierId: string;

  @Column({
    type: 'enum',
    enum: LoyaltyTierRewardType,
  })
  type: LoyaltyTierRewardType;

  // برای cashback: درصد بازگشت از مبلغ سفارش
  // برای discount: درصد تخفیف از مبلغ سفارش
  // برای free_shipping: استفاده نمی‌شود (null)
  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  value: number | null;

  @CreateDateColumn()
  createdAt: Date;
}
