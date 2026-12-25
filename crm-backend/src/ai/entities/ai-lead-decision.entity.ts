import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
@Entity('ai_lead_decisions')
@Unique(['userId', 'customerId'])
export class AiLeadDecision {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) userId: string;
  @Column({ type: 'uuid' }) customerId: string;
  @Column({ type: 'varchar', length: 20 }) status: 'dismissed' | 'converted';
  @Column({ type: 'uuid', nullable: true }) leadId: string | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
