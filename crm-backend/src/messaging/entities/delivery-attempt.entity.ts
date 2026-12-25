import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('message_delivery_attempts')
@Index(['recipientId', 'attemptNumber'], { unique: true })
export class DeliveryAttempt {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') recipientId: string;
  @Column({ type: 'int' }) attemptNumber: number;
  @Column({ length: 20 }) status: 'sent' | 'delivered' | 'failed';
  @Column({ type: 'jsonb', nullable: true }) providerResponse: Record<
    string,
    any
  > | null;
  @Column({ type: 'varchar', length: 120, nullable: true }) providerMessageId:
    string | null;
  @CreateDateColumn() attemptedAt: Date;
}
