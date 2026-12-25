import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type SalesShipmentStatus = 'draft' | 'announced' | 'finalized';
export type SalesShipmentWeightUnit = 'kg' | 'ton';

export type SalesShipmentAnnouncement = {
  companyId: string;
  companyName: string;
  phone: string | null;
  responsiblePerson: string | null;
  comment: string;
  announcedAt: string | null;
};

@Entity('sales_shipments')
@Index('UQ_sales_shipments_quote_id', ['quoteId'], { unique: true })
@Index('IDX_sales_shipments_status', ['status'])
@Index('IDX_sales_shipments_owner_id', ['ownerId'])
@Index('IDX_sales_shipments_shipping_company_id', ['shippingCompanyId'])
export class SalesShipment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'quote_id', type: 'integer' })
  quoteId: number;

  @Column({ name: 'owner_id', type: 'uuid' })
  ownerId: string;

  @Column({ name: 'customer_id', type: 'uuid', nullable: true })
  customerId: string | null;

  @Column({ name: 'customer_name', type: 'varchar', length: 200 })
  customerName: string;

  @Column({
    name: 'customer_phone',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  customerPhone: string | null;

  @Column({ type: 'varchar', length: 250, nullable: true })
  destination: string | null;

  @Column({
    name: 'vehicle_type',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  vehicleType: string | null;

  @Column({ type: 'numeric', precision: 18, scale: 3, nullable: true })
  weight: number | null;

  @Column({ name: 'weight_unit', type: 'varchar', length: 10, default: 'ton' })
  weightUnit: SalesShipmentWeightUnit;

  @Column({
    name: 'freight_amount',
    type: 'numeric',
    precision: 18,
    scale: 0,
    default: 0,
  })
  freightAmount: number;

  @Column({ name: 'shipping_company_id', type: 'uuid', nullable: true })
  shippingCompanyId: string | null;

  @Column({
    name: 'shipping_company_name',
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  shippingCompanyName: string | null;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  announcements: SalesShipmentAnnouncement[];

  @Column({ name: 'admin_comment', type: 'text', nullable: true })
  adminComment: string | null;

  @Column({ type: 'varchar', length: 30, default: 'draft' })
  status: SalesShipmentStatus;

  @Column({ name: 'sms_sent', type: 'boolean', default: false })
  smsSent: boolean;

  @Column({ name: 'sms_meta', type: 'jsonb', nullable: true })
  smsMeta: Record<string, unknown> | null;

  @Column({ name: 'finalized_at', type: 'timestamptz', nullable: true })
  finalizedAt: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
