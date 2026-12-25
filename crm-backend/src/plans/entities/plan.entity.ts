import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum PlanStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('plans')
export class Plan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'decimal' })
  monthlyPrice: number;

  @Column({ type: 'decimal', default: 0 })
  yearlyPrice: number;

  @Column({ type: 'decimal', default: 0 })
  discountPrice: number;

  @Column()
  durationDays: number;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'jsonb' })
  features: string[];

  // مسیرهای منویی که این پلن به آن‌ها دسترسی دارد.
  // null یا آرایه خالی = دسترسی کامل (سازگاری با پلن‌های قدیمی).
  @Column({ type: 'jsonb', nullable: true })
  allowedMenus?: string[] | null;

  @Column({ nullable: true })
  color?: string;

  @Column({ nullable: true })
  icon?: string;

  @Column({
    type: 'enum',
    enum: PlanStatus,
    default: PlanStatus.ACTIVE,
  })
  status: PlanStatus;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ default: 5 })
  maxBusinesses: number;

  @Column({ default: 0 })
  userCount: number;

  @OneToMany(() => User, (user) => user.plan)
  users: User[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
