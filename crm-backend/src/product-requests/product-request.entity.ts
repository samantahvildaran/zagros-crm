import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('product_requests')
@Index(['userId', 'createdAt'])
export class ProductRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: string;

  @Column({ type: 'uuid', nullable: true })
  customerId: string | null;

  @Column({ type: 'varchar', length: 200, default: '' })
  customerName: string;

  @Column({ default: '' })
  factory: string;

  @Column({ default: '' })
  purchaseType: string;

  @Column({ default: '' })
  province: string;

  @Column({ default: '' })
  city: string;

  @Column({ default: '' })
  vehicleType: string;

  @Column({ type: 'jsonb', default: [] })
  items: any[];

  @Column({ default: 'pending' })
  status: string;

  @Column({ type: 'int', nullable: true })
  proformaId: number | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
