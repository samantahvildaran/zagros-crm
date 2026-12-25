import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity('ai_lead_events')
@Index('idx_ai_lead_events_user_customer', [
  'userId',
  'customerId',
  'createdAt',
])
export class AiLeadEvent {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'uuid' }) userId: string;
  @Column({ type: 'uuid' }) customerId: string;
  @Column({ length: 20 }) event:
    'created' | 'viewed' | 'dismissed' | 'converted' | 'duplicate' | 'failed';
  @Column({ type: 'uuid', nullable: true }) leadId: string | null;
  @Column({ type: 'jsonb', default: () => "'{}'" }) metadata: Record<
    string,
    unknown
  >;
  @CreateDateColumn() createdAt: Date;
}
