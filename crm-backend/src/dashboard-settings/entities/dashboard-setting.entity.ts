import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('dashboard_settings')
export class DashboardSetting {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 40, unique: true, default: 'default' })
  singletonKey: string;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  quickActions: Array<{ key: string; title: string; icon: string }>;

  @Column({ type: 'varchar', length: 30, default: 'pending_accounting' })
  quoteApprovalMode: 'pending_accounting' | 'financial_approved';

  @Column({ type: 'jsonb', default: () => "'[{\"value\":\"cash\",\"label\":\"نقدی\"},{\"value\":\"check\",\"label\":\"چکی\"},{\"value\":\"credit\",\"label\":\"اعتباری\"}]'::jsonb" })
  settlementMethods: Array<{ value: string; label: string }>;

  @Column({ type: 'boolean', default: false })
  customerPortalOtpTestMode: boolean;

  @UpdateDateColumn()
  updatedAt: Date;
}
