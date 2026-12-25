import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CustomerCreditParameter } from '../../definitions/entities/customer-credit-parameter.entity';
import { Customer } from './customer.entity';

export type CustomerCreditGrade = 'A' | 'B' | 'C' | 'D' | 'E';

@Entity('customer_credit_parameter_values')
@Index(
  'UQ_customer_credit_parameter_values_customer_parameter',
  ['customerId', 'parameterId'],
  { unique: true },
)
@Index('IDX_customer_credit_parameter_values_customer', ['customerId'])
@Index('IDX_customer_credit_parameter_values_parameter', ['parameterId'])
export class CustomerCreditParameterValue {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  customerId: string;

  @ManyToOne(() => Customer, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  @Column({ type: 'uuid' })
  parameterId: string;

  @ManyToOne(() => CustomerCreditParameter, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'parameterId' })
  parameter: CustomerCreditParameter;

  @Column({ type: 'numeric', precision: 18, scale: 3 })
  value: number;

  @Column({ type: 'varchar', length: 1 })
  grade: CustomerCreditGrade;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
