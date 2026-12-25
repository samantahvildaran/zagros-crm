import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('occasions')
@Index('idx_occasions_user_month', ['userId', 'month'])
@Index('idx_occasions_system_month', ['isSystem', 'month'])
export class Occasion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /** null = system-wide Iranian occasion */
  @Column({ type: 'uuid', nullable: true })
  userId: string | null;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  /** Jalali month 1-12 */
  @Column({ type: 'smallint' })
  month: number;

  /** Jalali day 1-31 */
  @Column({ type: 'smallint' })
  day: number;

  @Column({ type: 'boolean', default: false })
  isSystem: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any> | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
