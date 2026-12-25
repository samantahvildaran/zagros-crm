import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { MessengerPlatform } from './messenger-setting.entity';

@Entity('invoice_share_tokens')
@Index('uq_invoice_share_token_hash', ['tokenHash'], {
  unique: true,
})
@Index('idx_invoice_share_owner_quote', ['ownerId', 'quoteId', 'platform'])
@Index('idx_invoice_share_expires_at', ['expiresAt'])
export class InvoiceShareToken {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 64 })
  ownerId: string;

  @Column({ type: 'integer' })
  quoteId: number;

  @Column({ type: 'varchar', length: 20 })
  platform: MessengerPlatform;

  @Column({ type: 'char', length: 64 })
  tokenHash: string;

  @Column({ type: 'text' })
  jpgPath: string;

  @Column({ type: 'text' })
  pdfPath: string;

  @Column({ type: 'timestamp with time zone' })
  expiresAt: Date;

  @Column({ type: 'timestamp with time zone', nullable: true })
  processingAt: Date | null;

  @Column({ type: 'timestamp with time zone', nullable: true })
  usedAt: Date | null;

  @Column({ type: 'varchar', length: 128, nullable: true })
  chatId: string | null;

  @Column({ type: 'text', nullable: true })
  lastError: string | null;

  @CreateDateColumn()
  createdAt: Date;
}
