import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export const DEFINITION_TYPES = [
  'customer_type',
  'purchase_power',
  'industry',
  'referral_source',
  'lead_status',
  'sales_stage',
  'activity_type',
  'activity_status',
  'follow_up_method',
  'customer_need',
  'price_decision',
  'follow_up_priority',
  'follow_up_result',
  'customer_history',
  'campaign_type',
  'campaign_status',
  'target_audience',
] as const;

export type DefinitionType = (typeof DEFINITION_TYPES)[number];

@Entity('definitions')
@Index('uq_definitions_type_name', ['type', 'name'], { unique: true })
@Index('idx_definitions_type_sort', ['type', 'sortOrder'])
export class Definition {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 32 })
  type: DefinitionType;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'int', default: 0 })
  sortOrder: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  color: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  icon: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
