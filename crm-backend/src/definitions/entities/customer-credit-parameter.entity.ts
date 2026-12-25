import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('customer_credit_parameters')
@Index('UQ_customer_credit_parameters_name', ['name'], { unique: true })
@Index('IDX_customer_credit_parameters_active', ['isActive'])
export class CustomerCreditParameter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  unit: string | null;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  gradeA: number;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  gradeB: number;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  gradeC: number;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  gradeD: number;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  gradeE: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
