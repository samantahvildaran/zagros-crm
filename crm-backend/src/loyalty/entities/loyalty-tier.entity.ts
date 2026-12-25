import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { LoyaltyTierReward } from './loyalty-tier-reward.entity';

// سطح‌بندی که خود کاربر (صاحب فروشگاه) تعریف می‌کند: یک نام (مثلا «برنز»)
// و یک بازه‌ی امتیاز ([fromPoints, toPoints]). مشتریانی که مجموع امتیازشان
// در این بازه باشد، این سطح را می‌گیرند و پاداش‌های متصل به آن را دریافت
// می‌کنند.
@Entity('loyalty_tiers')
@Index(['userId'])
@Index(['userId', 'fromPoints', 'toPoints'])
export class LoyaltyTier {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ type: 'int', default: 0 })
  fromPoints: number;

  @Column({ type: 'int', default: 0 })
  toPoints: number;

  @Column({ default: true })
  isActive: boolean;

  // ترتیب نمایش/اولویت در صورت هم‌پوشانی بازه‌ها (بالاترین اولویت برنده است)
  @Column({ type: 'int', default: 0 })
  priority: number;

  @OneToMany(() => LoyaltyTierReward, (reward) => reward.tier, {
    cascade: true,
    eager: true,
  })
  rewards: LoyaltyTierReward[];

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
