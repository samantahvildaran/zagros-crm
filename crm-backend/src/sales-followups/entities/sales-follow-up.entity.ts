import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CatalogProduct } from '../../admin/catalog.entities';
import { Customer } from '../../customers/entities/customer.entity';
import { Definition } from '../../definitions/entities/definition.entity';
import { Lead } from '../../leads/entities/lead.entity';
import { User } from '../../users/entities/user.entity';

@Entity('sales_follow_ups')
@Index('idx_sales_follow_ups_user', ['userId'])
@Index('idx_sales_follow_ups_customer', ['customerId'])
@Index('idx_sales_follow_ups_lead', ['leadId'])
@Index('idx_sales_follow_ups_product', ['productId'])
@Index('idx_sales_follow_ups_stage', ['salesStageDefinitionId'])
@Index('idx_sales_follow_ups_next', ['nextFollowUpAt'])
@Index('idx_sales_follow_ups_created', ['createdAt'])
export class SalesFollowUp {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'uuid' })
  customerId: string;

  @Column({ type: 'uuid', nullable: true })
  leadId: string | null;

  @Column({ type: 'int' })
  productId: number;

  @Column({ type: 'uuid', nullable: true })
  salesStageDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  followUpMethodDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  referralSourceDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  purchasePowerDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  activityStatusDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  priceDecisionDefinitionId: string | null;

  @Column({ type: 'uuid', nullable: true })
  priorityDefinitionId: string | null;

  @Column({ type: 'smallint', default: 50 })
  successProbability: number;

  @Column({ type: 'text', nullable: true })
  note: string | null;

  @Column({ type: 'timestamp', nullable: true })
  nextFollowUpAt: Date | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  resultType: string | null;

  @Column({ type: 'text', nullable: true })
  resultNote: string | null;

  @Column({ type: 'timestamp', nullable: true })
  resultRegisteredAt: Date | null;

  @Column({ type: 'uuid', nullable: true })
  customerHistoryDefinitionId: string | null;

  @Column({ type: 'smallint', nullable: true })
  estimatedCredit: number | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Customer, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  @ManyToOne(() => Lead, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'leadId' })
  lead: Lead | null;

  @ManyToOne(() => CatalogProduct, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'productId' })
  product: CatalogProduct;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'salesStageDefinitionId' })
  salesStage: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'followUpMethodDefinitionId' })
  followUpMethod: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'referralSourceDefinitionId' })
  referralSource: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'purchasePowerDefinitionId' })
  purchasePower: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'activityStatusDefinitionId' })
  activityStatus: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'priceDecisionDefinitionId' })
  priceDecision: Definition | null;

  @ManyToOne(() => Definition, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'priorityDefinitionId' })
  priority: Definition | null;

  @ManyToMany(() => Definition)
  @JoinTable({
    name: 'sales_follow_up_needs',
    joinColumn: {
      name: 'followUpId',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'definitionId',
      referencedColumnName: 'id',
    },
  })
  customerNeeds: Definition[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
