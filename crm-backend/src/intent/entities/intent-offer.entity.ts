import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity('intent_offers')
@Index(['userId', 'executionId'], { unique: true })
export class IntentOffer {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column('uuid') userId: string;
  @Column('uuid') executionId: string;
  @Column('uuid', { nullable: true }) customerId: string | null;
  @Column({ length: 64, unique: true }) code: string;
  @Column({ type: 'numeric', precision: 10, scale: 2 }) discountPercent: number;
  @Column({ type: 'timestamptz' }) expiresAt: Date;
  @Column({ length: 20, default: 'pending' }) status:
    'pending' | 'redeemed' | 'expired' | 'cancelled';
  @Column({ type: 'jsonb', default: {} }) metadata: Record<string, any>;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
